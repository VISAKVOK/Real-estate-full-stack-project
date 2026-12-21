<?php
namespace App\Http\Controllers\Api\V1;
use App\Models\{Estimation,Inquiry,Property,User};
use Illuminate\Http\Request;
class AdminController extends ApiController {
 public function dashboard(){return $this->ok(['total_users'=>User::count(),'total_properties'=>Property::count(),'pending_properties'=>Property::where('status','pending')->count(),'published_properties'=>Property::where('status','published')->count(),'total_estimations'=>Estimation::count(),'total_inquiries'=>Inquiry::count()]);}
 public function users(Request $r){return $this->paginated(User::when($r->search,fn($q,$v)=>$q->where('name','like',"%$v%")->orWhere('email','like',"%$v%"))->paginate(20),'Users retrieved successfully');}
 public function properties(){return $this->paginated(Property::with(['user','propertyType','province'])->latest()->paginate(20),'Properties retrieved successfully');}
 public function approve(Property $property){$property->update(['status'=>'published','published_at'=>now()]);return $this->ok($property,'Property approved');}
 public function reject(Request $r,Property $property){$r->validate(['reason'=>'required|string|max:1000']);$property->update(['status'=>'rejected']);return $this->ok($property,'Property rejected');}
 public function featured(Property $property){$property->update(['is_featured'=>!$property->is_featured]);return $this->ok($property,'Featured status updated');}
}
