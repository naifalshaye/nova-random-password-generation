# Nova Random Password Generation Field
A Laravel Nova password field with a button that generates a random password, and a copy button.

Passwords are generated in the browser with the Web Crypto API (`crypto.getRandomValues`), contain at least one
character of every enabled type, and are hashed by Nova's `Password` field before they are saved.

## Requirements
- PHP 8.2 or higher
- Laravel 12 or 13
- Laravel Nova 5

For Nova 3, use the 1.x releases: `composer require naif/generate-password:^1.5`

## Installation:

You can install the package in to a Laravel app that uses Nova via composer:

```bash
composer require naif/generate-password
```

## Usage:
<h4>Add the below to Nova/User.php resource:</h4>

```php
use Naif\GeneratePassword\GeneratePassword;

// and add in the fields

GeneratePassword::make('Password')
    ->onlyOnForms()
    ->creationRules('required', 'string', 'min:12')
    ->updateRules('nullable', 'string', 'min:12')
    ->length(16) // You can specify the password length here (default 10)
    ->excludeRules(['Symbols']), // exclude characters types from password
    // (Symbols, Numbers, Uppercase, Lowercase), do not call the method to include all types
```

Saving the form with an empty password keeps the current one.

<img src="https://raw.githubusercontent.com/naifalshaye/nova-random-password-generation/master/screenshots/screen.gif" width="700">

## Masked input

By default the password is shown in clear text, so you can read it out or copy it. Add `masked()` to show the
input as a password field with a Show/Hide button instead:

```php
GeneratePassword::make('Password')
    ->onlyOnForms()
    ->length(16)
    ->masked(),
```

A generated password stays hidden until you click Show, and Copy works while it is hidden.

## Upgrading from 1.x

2.0 works with Nova 5 only. Apps still on Nova 3 should stay on 1.x.

1. Update your app to PHP 8.2+, Laravel 12 or 13 and Nova 5.
2. Require the new version: `composer require naif/generate-password:^2.0`

The field's PHP methods are unchanged, so your resources need no changes. What you will notice:

- Uppercase letters now cover A-Z (1.x only used A-P), and every enabled character type appears at least once.
- Errors show as a Nova toast instead of a browser alert.
- The input's id is the field's attribute (for example `password`) instead of its name (`Password`), in case your
  own CSS or browser tests use it.

## Building the assets

The compiled assets in `dist/` are part of the package, so this is only needed to change the field:

```bash
composer install            # installs laravel/nova-devtool (requires your Nova credentials)
npm install
npm run prod
```

## Support:
naif@naif.io

https://www.linkedin.com/in/naif

## License:
The MIT License (MIT). Please see [License File](LICENSE) for more information.
