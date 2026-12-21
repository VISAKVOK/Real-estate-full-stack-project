<?php
namespace App\Http\Controllers\Api\V1;
use App\Http\Requests\StoreEstimationRequest;
use App\Models\Estimation;
use App\Services\PropertyEstimationService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
class EstimationController extends ApiController {
 public function store(StoreEstimationRequest $r,PropertyEstimationService $service){$input=$r->validated();$result=$service->calculate($input);$guest=$r->user()?null:Str::random(48);$est=DB::transaction(function()use($r,$input,$result,$guest){$e=Estimation::create(['user_id'=>$r->user()?->id,'guest_token'=>$guest,'property_type_id'=>$input['property_type_id'],'province_id'=>$input['province_id'],'district_id'=>$input['district_id']??null,'listing_purpose'=>$input['listing_purpose'],'estimated_price'=>$result['estimated_price'],'minimum_price'=>$result['minimum_price'],'maximum_price'=>$result['maximum_price'],'price_per_sqm'=>$result['price_per_sqm'],'comparable_count'=>$result['comparable_count'],'data_availability'=>$result['data_availability'],'method'=>$result['method'],'input_snapshot'=>$input,'calculation_snapshot'=>$result,'disclaimer'=>$result['disclaimer']]);foreach($result['comparable_ids'] as $id)DB::table('estimation_comparables')->insert(['estimation_id'=>$e->id,'property_id'=>$id,'price_per_sqm'=>0,'created_at'=>now(),'updated_at'=>now()]);return $e;});return $this->ok(['estimation'=>$est,'guest_token'=>$guest],'Estimate calculated successfully',201);}
 public function index(Request $r){$p=Estimation::where('user_id',$r->user()->id)->latest()->paginate(12);return $this->paginated($p,'Estimation history retrieved successfully');}
 public function show(Request $r,Estimation $estimation){$allowed=$r->user()?($r->user()->id===$estimation->user_id||$r->user()->isAdmin()):hash_equals((string)$estimation->guest_token,(string)$r->header('X-Guest-Token'));abort_unless($allowed,403);return $this->ok($estimation,'Estimation retrieved successfully');}
 public function destroy(Request $r,Estimation $estimation){abort_unless($r->user()->id===$estimation->user_id||$r->user()->isAdmin(),403);$estimation->delete();return $this->ok(null,'Estimation deleted successfully');}
 public function statistics(Request $r){$q=Estimation::where('user_id',$r->user()->id);return $this->ok(['total'=>(clone$q)->count(),'average'=>(float)(clone$q)->avg('estimated_price'),'highest'=>(float)(clone$q)->max('estimated_price'),'recent'=>(clone$q)->latest()->first()]);}
}
