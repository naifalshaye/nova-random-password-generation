<?php

namespace Naif\GeneratePassword;

use Laravel\Nova\Fields\Password;

class GeneratePassword extends Password
{
    /**
     * The field's component.
     *
     * @var string
     */
    public $component = 'generate-password';

    /**
     * Length of the generated password (default 10).
     *
     * @return $this
     */
    public function length($length)
    {
        return $this->withMeta([
            'length' => (int) $length,
        ]);
    }

    /**
     * Character types to leave out: any of "Symbols", "Numbers", "Uppercase", "Lowercase".
     *
     * @return $this
     */
    public function excludeRules($rules)
    {
        return $this->withMeta([
            'exclude_rules' => array_values((array) $rules),
        ]);
    }
}
