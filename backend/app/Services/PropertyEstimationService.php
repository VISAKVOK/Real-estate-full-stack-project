<?php
namespace App\Services;
use App\Models\{Amenity,LocationPrice,Property,PropertyType};
use Illuminate\Support\Collection;
class PropertyEstimationService {
 public function calculate(array $input): array {
  $type=PropertyType::findOrFail($input['property_type_id']);
  $area=$this->valuationArea($type->slug,$input); abort_if($area<=0,422,'A land or building area is required for this property type.');
  $comparables=Property::published()->where('listing_purpose',$input['listing_purpose'])->where('property_type_id',$type->id)->where('province_id',$input['province_id'])->when($input['district_id']??null,fn($q,$v)=>$q->where('district_id',$v))->whereRaw('COALESCE(building_area, land_area) BETWEEN ? AND ?',[$area*.6,$area*1.4])->get();
  $rates=$comparables->map(fn($p)=>(float)$p->price/max(1,(float)($p->building_area?:$p->land_area)))->sort()->values();
  $baseRate=$rates->count()>=3?$this->median($rates):(float)(LocationPrice::where('province_id',$input['province_id'])->when($input['district_id']??null,fn($q,$v)=>$q->where(fn($x)=>$x->where('district_id',$v)->orWhereNull('district_id')))->where(fn($q)=>$q->where('property_type_id',$type->id)->orWhereNull('property_type_id'))->where('listing_purpose',$input['listing_purpose'])->orderByRaw('district_id IS NULL')->orderByRaw('property_type_id IS NULL')->value('price_per_sqm')?:500);
  $factors=[]; $factor=1.0;
  $conditions=['brand_new'=>1.12,'excellent'=>1.07,'good'=>1,'fair'=>.9,'needs_renovation'=>.78]; $conditionFactor=$conditions[$input['condition']]; $factor*=$conditionFactor; $factors[]=['label'=>'Property condition','factor'=>$conditionFactor];
  if(!empty($input['year_built'])) { $age=max(0,(int)date('Y')-(int)$input['year_built']); $ageFactor=max(.72,1-min($age,40)*.007); $factor*=$ageFactor; $factors[]=['label'=>'Property age','factor'=>round($ageFactor,4)]; }
  if(($input['road_width']??0)>=12){$factor*=1.05;$factors[]=['label'=>'Wide road access','factor'=>1.05];}
  $amenityPercent=(float)Amenity::whereIn('id',$input['amenity_ids']??[])->sum('adjustment_percent'); $amenityFactor=1+min($amenityPercent,15)/100; $factor*=$amenityFactor; if($amenityPercent>0)$factors[]=['label'=>'Amenities','factor'=>round($amenityFactor,4)];
  $central=round($area*$baseRate*(float)$type->base_multiplier*$factor,-2); $spread=$rates->count()>=5?.08:($rates->count()>=3?.12:.18);
  return ['estimated_price'=>$central,'minimum_price'=>round($central*(1-$spread),-2),'maximum_price'=>round($central*(1+$spread),-2),'price_per_sqm'=>round($central/$area,2),'comparable_count'=>$rates->count(),'data_availability'=>$rates->count()>=5?'high':($rates->count()>=3?'medium':'limited'),'method'=>$rates->count()>=3?'Median comparable listing method':'Configured location base-rate method','area_used'=>$area,'base_price_per_sqm'=>round($baseRate,2),'applied_adjustments'=>$factors,'comparable_ids'=>$comparables->pluck('id')->all(),'disclaimer'=>'This demonstration estimate uses listing prices, not completed sale prices. It is informational and is not a professional appraisal.'];
 }
 private function valuationArea(string $slug,array $input): float { return (float)(in_array($slug,['land'])?($input['land_area']??0):($input['building_area']??$input['land_area']??0)); }
 private function median(Collection $values): float { $count=$values->count(); $mid=intdiv($count,2); return $count%2?(float)$values[$mid]:((float)$values[$mid-1]+(float)$values[$mid])/2; }
}
