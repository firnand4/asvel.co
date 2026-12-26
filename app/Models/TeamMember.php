<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TeamMember extends Model
{
    protected $fillable = ['name','full_name','role','expertise','bio','skills','emoji','photo','linkedin_url','sinta_url','scholar_url','order','is_active'];
    protected $casts    = ['skills' => 'array', 'is_active' => 'boolean'];
}
