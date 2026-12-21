<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;
class PropertyResource extends JsonResource {
 public function toArray(Request $request): array {
  $cover=$this->whenLoaded('images')?->first();
  return ['id'=>(string)$this->id,'title'=>$this->title,'slug'=>$this->slug,'description'=>$this->description,
   'property_type'=>$this->whenLoaded('propertyType',fn()=>['id'=>$this->propertyType->id,'name'=>$this->propertyType->name]),
   'province'=>$this->whenLoaded('province',fn()=>['id'=>$this->province->id,'name'=>$this->province->name]),
   'district'=>$this->whenLoaded('district',fn()=> $this->district?['id'=>$this->district->id,'name'=>$this->district->name]:null),
   'location'=>collect([$this->address,$this->district?->name,$this->province?->name])->filter()->join(', '),
   'price'=>(float)$this->price,'currency'=>$this->currency,'listing_purpose'=>$this->listing_purpose,'status'=>$this->status,
   'bedrooms'=>$this->bedrooms,'bathrooms'=>$this->bathrooms,'parking_spaces'=>$this->parking_spaces,'floors'=>$this->floors,
   'land_area'=>$this->land_area?(float)$this->land_area:null,'building_area'=>$this->building_area?(float)$this->building_area:null,
   'area_sqm'=>(float)($this->building_area?:$this->land_area),'year_built'=>$this->year_built,'condition'=>$this->condition,
   'furnishing'=>$this->furnishing,'is_featured'=>$this->is_featured,'views_count'=>$this->views_count,
   'cover_image'=>$cover?$this->imageUrl($cover->path):'/images/cardHouse.avif',
   'images'=>$this->whenLoaded('images',fn()=>$this->images->map(fn($i)=>['id'=>$i->id,'url'=>$this->imageUrl($i->path),'is_cover'=>$i->is_cover])),
   'amenities'=>$this->whenLoaded('amenities',fn()=>$this->amenities->map->only(['id','name','slug'])),'created_at'=>$this->created_at?->toISOString()];
 }
 private function imageUrl(string $path): string { return str_starts_with($path,'http://')||str_starts_with($path,'https://')||str_starts_with($path,'/')?$path:Storage::url($path); }
}
