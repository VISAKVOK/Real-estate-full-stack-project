<?php
namespace App\Policies;
use App\Models\{Property,User};
class PropertyPolicy { public function update(User $user,Property $property): bool{return $user->isAdmin()||$user->id===$property->user_id;} public function delete(User $user,Property $property): bool{return $this->update($user,$property);} }
