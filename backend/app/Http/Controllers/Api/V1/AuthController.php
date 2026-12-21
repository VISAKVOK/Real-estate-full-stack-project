<?php
namespace App\Http\Controllers\Api\V1;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{Auth,Hash,Password};
use Illuminate\Validation\Rules\Password as PasswordRule;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Support\Str;
class AuthController extends ApiController {
 public function register(Request $r){$data=$r->validate(['name'=>'required|string|max:120','email'=>'required|email|max:255|unique:users','phone'=>'nullable|string|max:40','password'=>['required','confirmed',PasswordRule::min(8)->letters()->numbers()]]);$user=User::create($data);$user->sendEmailVerificationNotification();Auth::guard('web')->login($user);$r->session()->regenerate();return $this->ok($user->only(['id','name','email','phone','role']), 'Account created successfully',201);}
 public function login(Request $r){$data=$r->validate(['email'=>'required|email','password'=>'required|string','remember'=>'boolean']);if(!Auth::guard('web')->attempt(['email'=>$data['email'],'password'=>$data['password'],'status'=>'active'],$data['remember']??false))return response()->json(['success'=>false,'message'=>'The provided credentials are incorrect.'],422);$r->session()->regenerate();return $this->ok($r->user()->only(['id','name','email','phone','role']),'Signed in successfully');}
 public function logout(Request $r){Auth::guard('web')->logout();$r->session()->invalidate();$r->session()->regenerateToken();return $this->ok(null,'Signed out successfully');}
 public function me(Request $r){return $this->ok($r->user());}
 public function forgot(Request $r){$r->validate(['email'=>'required|email']);Password::sendResetLink($r->only('email'));return $this->ok(null,'If that account exists, a reset link has been sent.');}
 public function reset(Request $r){$data=$r->validate(['email'=>'required|email','token'=>'required','password'=>['required','confirmed',PasswordRule::min(8)->letters()->numbers()]]);$status=Password::reset($data,function(User $user,string $password){$user->forceFill(['password'=>Hash::make($password),'remember_token'=>Str::random(60)])->save();event(new PasswordReset($user));});return $status===Password::PasswordReset?$this->ok(null,'Password reset successfully'):response()->json(['success'=>false,'message'=>__($status)],422);}
 public function verificationNotification(Request $r){if(!$r->user()->hasVerifiedEmail())$r->user()->sendEmailVerificationNotification();return $this->ok(null,'Verification link sent.');}
 public function verify(Request $r,int $id,string $hash){$user=User::findOrFail($id);abort_unless(hash_equals((string)$hash,sha1($user->getEmailForVerification())),403);if(!$user->hasVerifiedEmail())$user->markEmailAsVerified();return $this->ok(null,'Email verified successfully.');}
}
