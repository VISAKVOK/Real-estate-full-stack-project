<?php
namespace App\Http\Controllers\Api\V1;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{Hash,Storage};
use Illuminate\Validation\Rule;
class ProfileController extends ApiController {
 public function show(Request $r){return $this->ok($r->user());}
 public function update(Request $r){$data=$r->validate(['name'=>'sometimes|required|string|max:120','phone'=>'nullable|string|max:40','email'=>['sometimes','required','email',Rule::unique('users')->ignore($r->user()->id)]]);if(isset($data['email'])&&$data['email']!==$r->user()->email)$data['email_verified_at']=null;$r->user()->update($data);return $this->ok($r->user(),'Profile updated successfully');}
 public function password(Request $r){$d=$r->validate(['current_password'=>'required|current_password','password'=>'required|confirmed|min:8']);$r->user()->update(['password'=>Hash::make($d['password'])]);return $this->ok(null,'Password changed successfully');}
 public function avatar(Request $r){$r->validate(['avatar'=>'required|image|mimes:jpg,jpeg,png,webp|max:5120']);if($r->user()->avatar_path)Storage::disk('public')->delete($r->user()->avatar_path);$path=$r->file('avatar')->store('avatars','public');$r->user()->update(['avatar_path'=>$path]);return $this->ok(['url'=>Storage::url($path)],'Avatar updated successfully');}
}
