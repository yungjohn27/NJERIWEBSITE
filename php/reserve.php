<?php
declare(strict_types=1);

require __DIR__ . '/config.php';

$isAjax = ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'XMLHttpRequest';
$pageUrl = '../html/index.html';

/** Send the result as JSON (fetch) or redirect back to the page (plain form post). */
function respond(bool $success, string $message, int $status = 200, array $errors = []): void
{
    global $isAjax, $pageUrl;
    if ($isAjax) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => $success, 'message' => $message, 'errors' => $errors]);
    } else {
        $flag = $success ? 'success' : 'error';
        header("Location: {$pageUrl}?reservation={$flag}#reservation");
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request method.', 405);
}

// Honeypot: real visitors never fill this hidden field in.
if (trim((string)($_POST['website'] ?? '')) !== '') {
    respond(true, 'Thank you! Your reservation request has been received.');
}

// ---- Collect and sanitise input ----
$name     = trim((string)($_POST['name'] ?? ''));
$email    = trim((string)($_POST['email'] ?? ''));
$phone    = preg_replace('/[\s\-()]/', '', (string)($_POST['phone'] ?? ''));
$date     = trim((string)($_POST['date'] ?? ''));
$guests   = trim((string)($_POST['guests'] ?? ''));
$meal     = trim((string)($_POST['meal'] ?? ''));
$requests = trim((string)($_POST['requests'] ?? ''));

// ---- Server-side validation (never trust the browser alone) ----
$errors = [];

if ($name === '' || mb_strlen($name) < 2 || mb_strlen($name) > 100 || !preg_match("/^[A-Za-z][A-Za-z\s'.\-]*$/", $name)) {
    $errors['name'] = 'Enter a valid full name (letters only, 2-100 characters).';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
    $errors['email'] = 'Enter a valid email address.';
}
if (!preg_match('/^(?:\+254|254|0)[17]\d{8}$/', $phone)) {
    $errors['phone'] = 'Enter a valid Kenyan phone number.';
}

$parsed = DateTime::createFromFormat('!Y-m-d', $date);
$validDate = $parsed && $parsed->format('Y-m-d') === $date;
if (!$validDate) {
    $errors['date'] = 'Choose a valid reservation date.';
} elseif ($parsed < new DateTime('today')) {
    $errors['date'] = 'The reservation date cannot be in the past.';
}

if (!ctype_digit($guests) || (int)$guests < 1 || (int)$guests > 30) {
    $errors['guests'] = 'Guests must be a whole number from 1 to 30.';
}

$allowedMeals = ['', 'Nyama Choma', 'Ugali & Beef', 'Chicken Pilau', 'Chapati & Beans', 'Githeri', 'Mukimo', 'Other'];
if (!in_array($meal, $allowedMeals, true)) {
    $errors['meal'] = 'Please choose a meal from the list.';
}
if (mb_strlen($requests) > 500) {
    $errors['requests'] = 'Special requests must be 500 characters or fewer.';
}

if ($errors) {
    respond(false, 'Please correct the highlighted fields and try again.', 422, $errors);
}

// ---- Store the reservation (prepared statement prevents SQL injection) ----
$conn = db_connect();
if (!$conn) {
    respond(false, 'We could not connect to the database. Please try again later or call us on 0712 345 678.', 500);
}

$stmt = $conn->prepare(
    'INSERT INTO reservations (full_name, email, phone, reservation_date, guests, preferred_meal, special_requests)
     VALUES (?, ?, ?, ?, ?, ?, ?)'
);
if (!$stmt) {
    error_log('Prepare failed: ' . $conn->error);
    respond(false, 'Something went wrong while saving your reservation. Please try again.', 500);
}

$guestCount = (int)$guests;
$stmt->bind_param('ssssiss', $name, $email, $phone, $date, $guestCount, $meal, $requests);

if (!$stmt->execute()) {
    error_log('Insert failed: ' . $stmt->error);
    $stmt->close();
    $conn->close();
    respond(false, 'Something went wrong while saving your reservation. Please try again.', 500);
}

$stmt->close();
$conn->close();

respond(true, 'Thank you, ' . explode(' ', $name)[0] . '! Your reservation request has been received. We will contact you to confirm.');
