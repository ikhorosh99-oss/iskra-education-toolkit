# ISKRA Education Toolkit

A dependency-free numeric answer validator for educational websites, practice tools and tutoring software. This is a new, independently developed open-source component of the ISKRA initiative, currently at version 0.1.0. It is not the commercial ISKRA platform and is not yet integrated into it.

## Why this exists

School answers can be mathematically equivalent despite differing notation. Comparing strings rejects valid answers such as 0,5 and 1/2; using floating-point arithmetic can introduce rounding errors. ISKRA uses reduced rational values backed by BigInt, with deliberately explicit input and tolerance rules.

## Quick start

Requires Node.js 20 or newer. No runtime dependencies or network requests.

```sh
git clone https://github.com/ikhorosh99-oss/iskra-education-toolkit.git
cd iskra-education-toolkit
npm test
```

```js
import { checkAnswer } from './src/index.mjs';
checkAnswer('0,5', '1/2'); // { status: 'correct' }
checkAnswer('0.333', '1/3'); // { status: 'incorrect' }
checkAnswer('0.333', '1/3', { absoluteTolerance: '0.001' }); // correct
checkAnswer('1/0', '2'); // { status: 'invalid' }
```

- Exact numeric comparisons for integers, decimals and fractions; comma and point decimal separators.
- Optional absolute tolerance and accepted-answer alternatives.
- Bounded input, no expression evaluation, no telemetry, no third-party task bank.
- Invalid configurations raise TypeError; malformed learner answers return an invalid status.

## Scope and limitations

Only single numerical values are supported. Symbolic equivalence, interval notation, units, mixed fractions, scientific notation and multi-part answers are outside this release. Input limits are 256 characters and 100 digits; tolerance is absolute rather than relative. The library stores no student information. For graded exams, run answer verification on a trusted server, never expose expected answers to learners, and apply server-side rate limiting.

## Roadmap

- Document additional locale and notation requirements with real user feedback.
- Add property-based tests and browser compatibility checks.
- Explore an accessible integration example for educators and community contributors.

## Русская версия

Независимый открытый модуль для проверки числовых ответов в образовательных приложениях. Он сравнивает целые числа, конечные десятичные дроби и обыкновенные дроби без ошибок округления. Поддерживает десятичную запятую, заданную абсолютную погрешность и несколько допустимых вариантов ответа.

Модуль не содержит коммерческого кода платформы «Искра», банка заданий, персональных данных или ключей доступа. Это первая версия; интеграция с основной платформой пока не выполнена.

## Maintainer and license

Maintainer: Ivan Khorosh ([@ikhorosh99-oss](https://github.com/ikhorosh99-oss)).

Licensed under GNU Affero General Public License v3.0 (AGPL-3.0-only). The license grants rights under its terms for this repository only. It does not grant rights to the private ISKRA product, its brand, data or other assets. See LICENSE. Contributions and issue reports are welcome.
