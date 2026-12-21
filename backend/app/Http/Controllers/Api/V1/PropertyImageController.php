<?php
namespace App\Http\Controllers\Api\V1;
use App\Models\{Property,PropertyImage};
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB,Storage};
use Illuminate\Support\Str;
class PropertyImageController extends ApiController {
 private function owner(Request $r,Property $p): void { abort_unless($r->user()->id===$p->user_id||$r->user()->isAdmin(),403); }
 public function store(Request $r,Property $property){$this->owner($r,$property);$r->validate(['images'=>'required|array|min:1|max:10','images.*'=>'required|image|mimes:jpg,jpeg,png,webp|max:20480']);abort_if($property->images()->count()+count($r->file('images'))>20,422,'A property may have at most 20 images.');$items=DB::transaction(function()use($r,$property){$created=[];foreach($r->file('images') as $file){$path=$file->storeAs("properties/{$property->id}",Str::uuid().'.'.$file->extension(),'public');$created[]=$property->images()->create(['path'=>$path,'alt_text'=>$property->title,'is_cover'=>!$property->images()->exists()]);}return $created;});return $this->ok($items,'Images uploaded successfully',201);}
 public function destroy(Request $r,Property $property,PropertyImage $image){$this->owner($r,$property);abort_unless($image->property_id===$property->id,404);Storage::disk('public')->delete($image->path);$cover=$image->is_cover;$image->delete();if($cover)$property->images()->oldest()->first()?->update(['is_cover'=>true]);return $this->ok(null,'Image deleted successfully');}
 public function cover(Request $r,Property $property,PropertyImage $image){$this->owner($r,$property);abort_unless($image->property_id===$property->id,404);DB::transaction(function()use($property,$image){$property->images()->update(['is_cover'=>false]);$image->update(['is_cover'=>true]);});return $this->ok($image,'Cover image updated');}
}
