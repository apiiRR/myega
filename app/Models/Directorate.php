<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Directorate extends Model
{
        /**
     * fillable
     *
     * @var array
     */
    protected $fillable = [
        'name',
        'bod_id',
    ];

        /**
     * user
     *
     * @return void
     */
    public function bod()
    {
        return $this->belongsTo(User::class);
    }
}
