<?php
namespace App\Http\Controllers\Api\V1;
use App\Http\Requests\StorePropertyRequest;
use App\Http\Resources\PropertyResource;
use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
class PropertyController extends ApiController {
 private array $with=['propertyType','province','district','images','amenities'];
 public function index(Request $r){$q=Property::with($this->with)->published()->when($r->search,fn($q,$v)=>$q->where(fn($x)=>$x->where('title','like',"%$v%")->orWhere('address','like',"%$v%")))->when($r->property_type,fn($q,$v)=>$q->whereHas('propertyType',fn($x)=>$x->where('slug',$v)->orWhere('name',$v)))->when($r->province_id,fn($q,$v)=>$q->where('province_id',$v))->when($r->district_id,fn($q,$v)=>$q->where('district_id',$v))->when($r->listing_purpose,fn($q,$v)=>$q->where('listing_purpose',$v))->when($r->min_price,fn($q,$v)=>$q->where('price','>=',$v))->when($r->max_price,fn($q,$v)=>$q->where('price','<=',$v))->when($r->bedrooms,fn($q,$v)=>$q->where('bedrooms','>=',$v))->when($r->bathrooms,fn($q,$v)=>$q->where('bathrooms','>=',$v))->when($r->max_area,fn($q,$v)=>$q->whereRaw('COALESCE(building_area,land_area)<=?',[$v]));$sort=['price_asc'=>['price','asc'],'price_desc'=>['price','desc'],'oldest'=>['created_at','asc']][$r->sort]??['created_at','desc'];$p=$q->orderBy(...$sort)->paginate(min(48,max(1,(int)$r->input('per_page',12))));$p->setCollection(PropertyResource::collection($p->getCollection())->collection);return $this->paginated($p,'Properties retrieved successfully');}
 public function show(Property $property){abort_if($property->status!=='published' && auth()->id()!==$property->user_id,404);$property->increment('views_count');return $this->ok(new PropertyResource($property->load($this->with)),'Property retrieved successfully');}
 public function store(StorePropertyRequest $r){$property=DB::transaction(function()use($r){$data=$r->safe()->except('amenity_ids');$data['user_id']=$r->user()->id;$data['slug']=Str::slug($data['title']).'-'.Str::lower(Str::random(6));$data['status']='draft';$p=Property::create($data);$p->amenities()->sync($r->input('amenity_ids',[]));return $p;});return $this->ok(new PropertyResource($property->load($this->with)),'Property created successfully',201);}
 public function update(StorePropertyRequest $r,Property $property){abort_unless($r->user()->id===$property->user_id||$r->user()->isAdmin(),403);$property->update($r->safe()->except('amenity_ids'));$property->amenities()->sync($r->input('amenity_ids',[]));return $this->ok(new PropertyResource($property->load($this->with)),'Property updated successfully');}
 public function destroy(Request $r,Property $property){abort_unless($r->user()->id===$property->user_id||$r->user()->isAdmin(),403);$property->delete();return $this->ok(null,'Property deleted successfully');}
 public function mine(Request $r){$p=Property::with($this->with)->where('user_id',$r->user()->id)->latest()->paginate(12);$p->setCollection(PropertyResource::collection($p->getCollection())->collection);return $this->paginated($p,'Your properties retrieved successfully');}
 public function similar(Property $property){$items=Property::with($this->with)->published()->whereKeyNot($property->id)->where('property_type_id',$property->property_type_id)->where('province_id',$property->province_id)->limit(4)->get();return $this->ok(PropertyResource::collection($items),'Similar properties retrieved successfully');}
}
