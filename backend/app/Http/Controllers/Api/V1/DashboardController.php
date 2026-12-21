<?php
namespace App\Http\Controllers\Api\V1;
use App\Http\Resources\PropertyResource;
use App\Models\{Estimation,Favorite,Property};
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
class DashboardController extends ApiController {
 public function index(Request $r){$id=$r->user()->id;$properties=Property::where('user_id',$id);return $this->ok(['statistics'=>['total_properties'=>(clone$properties)->count(),'active_listings'=>(clone$properties)->where('status','published')->count(),'saved_properties'=>Favorite::where('user_id',$id)->count(),'total_estimations'=>Estimation::where('user_id',$id)->count()],'recent_properties'=>PropertyResource::collection((clone$properties)->with(['propertyType','province','district','images','amenities'])->latest()->limit(5)->get()),'recent_estimations'=>Estimation::where('user_id',$id)->latest()->limit(5)->get(),'charts'=>['estimations_by_month'=>Estimation::where('user_id',$id)->selectRaw("DATE_FORMAT(created_at, '%Y-%m') month, COUNT(*) total")->groupBy('month')->orderBy('month')->get(),'properties_by_status'=>(clone$properties)->select('status',DB::raw('COUNT(*) total'))->groupBy('status')->get()]]);}
}
