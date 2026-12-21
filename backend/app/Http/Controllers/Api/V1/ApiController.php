<?php
namespace App\Http\Controllers\Api\V1;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
class ApiController extends Controller {
 protected function ok(mixed $data=null, string $message='Request completed successfully', int $status=200): JsonResponse { return response()->json(['success'=>true,'message'=>$message,'data'=>$data],$status); }
 protected function paginated($paginator, string $message): JsonResponse { return response()->json(['success'=>true,'message'=>$message,'data'=>$paginator->items(),'meta'=>['current_page'=>$paginator->currentPage(),'last_page'=>$paginator->lastPage(),'per_page'=>$paginator->perPage(),'total'=>$paginator->total()]]); }
}
