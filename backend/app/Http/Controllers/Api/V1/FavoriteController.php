<?php
namespace App\Http\Controllers\Api\V1;
use App\Http\Resources\PropertyResource;
use App\Models\{Favorite,Property};
use Illuminate\Http\Request;
class FavoriteController extends ApiController {
 public function index(Request $r){$p=Property::with(['propertyType','province','district','images','amenities'])->whereHas('favorites',fn($q)=>$q->where('user_id',$r->user()->id))->paginate(12);$p->setCollection(PropertyResource::collection($p->getCollection())->collection);return $this->paginated($p,'Favorites retrieved successfully');}
 public function store(Request $r,Property $property){Favorite::firstOrCreate(['user_id'=>$r->user()->id,'property_id'=>$property->id]);return $this->ok(null,'Property saved successfully',201);}
 public function destroy(Request $r,Property $property){Favorite::where(['user_id'=>$r->user()->id,'property_id'=>$property->id])->delete();return $this->ok(null,'Property removed from favorites');}
}
