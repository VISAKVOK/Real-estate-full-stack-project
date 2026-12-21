<?php
namespace App\Http\Controllers\Api\V1;
use App\Http\Resources\PropertyResource;
use App\Models\{Estimation,Property,Province,User};
class HomeController extends ApiController {
 public function index(){return $this->ok(['statistics'=>$this->stats(),'featured_properties'=>PropertyResource::collection(Property::with(['propertyType','province','district','images','amenities'])->published()->where('is_featured',true)->limit(6)->get()),'popular_locations'=>Province::withCount(['districts'])->withCount(['properties'=>fn($q)=>$q->where('status','published')])->orderByDesc('properties_count')->limit(6)->get()]);}
 public function statistics(){return $this->ok($this->stats());}
 public function featured(){return $this->ok(PropertyResource::collection(Property::with(['propertyType','province','district','images','amenities'])->published()->where('is_featured',true)->limit(6)->get()));}
 private function stats(){return ['total_properties'=>Property::published()->count(),'total_estimations'=>Estimation::count(),'registered_users'=>User::count(),'available_locations'=>Province::count()];}
}
