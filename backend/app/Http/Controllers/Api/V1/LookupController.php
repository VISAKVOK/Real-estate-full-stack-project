<?php
namespace App\Http\Controllers\Api\V1;
use App\Models\{Amenity,Commune,District,PropertyType,Province};
class LookupController extends ApiController {
 public function propertyTypes(){return $this->ok(PropertyType::orderBy('name')->get());}
 public function amenities(){return $this->ok(Amenity::orderBy('name')->get());}
 public function provinces(){return $this->ok(Province::withCount('properties')->orderBy('name')->get());}
 public function districts(Province $province){return $this->ok($province->districts()->orderBy('name')->get());}
 public function communes(District $district){return $this->ok($district->communes()->orderBy('name')->get());}
 public function villages(Commune $commune){return $this->ok($commune->villages()->orderBy('name')->get());}
}
