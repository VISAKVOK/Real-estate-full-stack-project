<?php
namespace App\Http\Controllers\Api\V1;
use App\Models\{Inquiry,Property};
use Illuminate\Http\Request;
class InquiryController extends ApiController {
 public function store(Request $r,Property $property){$data=$r->validate(['name'=>'required|string|max:120','email'=>'required|email','phone'=>'nullable|string|max:40','message'=>'required|string|max:2000']);$data['user_id']=$r->user()?->id;$inquiry=$property->inquiries()->create($data);return $this->ok($inquiry,'Inquiry sent successfully',201);}
 public function index(Request $r){$p=Inquiry::with('property:id,title,user_id')->whereHas('property',fn($q)=>$q->where('user_id',$r->user()->id))->latest()->paginate(15);return $this->paginated($p,'Inquiries retrieved successfully');}
 public function read(Request $r,Inquiry $inquiry){abort_unless($inquiry->property?->user_id===$r->user()->id||$r->user()->isAdmin(),403);$inquiry->update(['is_read'=>true]);return $this->ok($inquiry,'Inquiry marked as read');}
}
