<?php
// Wysyłka formularzy ze strony na skrzynkę firmową. Odpowiada w JSON: {"ok":true} albo {"ok":false}.
header('Content-Type: application/json; charset=utf-8');
$DO = 'aluvetra@interia.pl';
$OD = 'formularz@' . preg_replace('/[^a-z0-9.-]/i', '', preg_replace('/^www\./', '', $_SERVER['SERVER_NAME'] ?? 'localhost'));
function koniec($ok, $kod = 200) { http_response_code($kod); echo json_encode(['ok' => $ok]); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') koniec(false, 405);
if (!empty($_POST['strona_www'])) koniec(true);               // pułapka na boty
$t = fn($k, $n) => trim(mb_substr((string)($_POST[$k] ?? ''), 0, $n));
$imie = $t('imie', 120); $tel = $t('telefon', 40); $mail = $t('email', 160); $tresc = $t('tresc', 8000);
$temat = str_replace(["\r", "\n"], ' ', $t('temat', 140)) ?: 'Wiadomość ze strony';
$mail = filter_var($mail, FILTER_VALIDATE_EMAIL) ?: '';
if ($imie === '' || ($tel === '' && $mail === '')) koniec(false, 422);
$body = "Imię / firma: $imie\nTelefon: $tel\nE-mail: $mail\n\n$tresc\n";
$h = "From: $OD\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit" . ($mail ? "\r\nReply-To: $mail" : '');
$ok = @mail($DO, '=?UTF-8?B?' . base64_encode($temat) . '?=', $body, $h);
koniec((bool)$ok, $ok ? 200 : 500);
