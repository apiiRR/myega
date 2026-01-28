<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Division extends Model
{
            /**
     * fillable
     *
     * @var array
     */
    protected $fillable = [
        'name',
        'general_manager_id',
        'directorates_id'
    ];

        /**
     * user
     *
     * @return void
     */
    public function generalManager()
    {
        return $this->belongsTo(User::class);
    }

            /**
     * directorates
     *
     * @return void
     */
    public function directorate()
    {
        return $this->belongsTo(Directorate::class, 'directorates_id');
    }
}
