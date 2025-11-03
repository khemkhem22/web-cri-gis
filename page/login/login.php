<?php
session_start();
$host = "localhost";
$port = "5432";
$dbname = "chiangrai";
$user = "postgres";
$password = "khem220646";

$conn = pg_connect("host=$host port=$port dbname=$dbname user=$user password=$password");
if (!$conn) {
    die("❌ ไม่สามารถเชื่อมต่อฐานข้อมูลได้");
}

$error = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM officer WHERE username=$1 AND password=$2";
    $result = pg_query_params($conn, $sql, array($username, $password));
    $user = pg_fetch_assoc($result);

    if ($user) {
        $_SESSION['username'] = $user['username'];
        header("Location: ../help/helpMap.php"); // redirect ไปหน้า homeOfficer
        exit; // หยุดการรัน PHP
    } else {
        $error = "❌ ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
    }
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LOGIN | G-EOC : CRI</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <!-- daisyUI -->
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <!-- Roboto fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
    <style>
        body {
            font-family: "Roboto", sans-serif;
            margin: 0;
            padding: 0;
        }
    </style>
</head>

<body class="bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen flex flex-col">

    <!-- Header -->
    <div class="flex justify-between items-center p-4 bg-white shadow-md h-[100px] max-sm:h-[80px]">
        <!-- โลโก้ + ชื่อ -->
        <div class="flex items-center gap-3 max-sm:gap-2">
            <img src="../../imgs/chiang_cai.png" alt="logo" class="w-16 h-16 max-sm:w-12 max-sm:h-12">
            <div class="text-5xl font-bold text-[#0000CD] max-sm:text-3xl">G-EOC</div>
        </div>
    </div>

    <!-- Login Container -->
    <div class="flex-grow flex items-center justify-center px-4">
        <div class="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
            <h2 class="text-3xl font-bold text-center text-[#0000CD] mb-6">เข้าสู่ระบบ</h2>

            <form action="login.php" method="POST" class="space-y-4">
                <!-- Username -->
                <div>
                    <label class="block text-gray-700 mb-1">ชื่อผู้ใช้</label>
                    <input type="text" name="username" placeholder="กรอกชื่อผู้ใช้"
                        class="w-full input input-bordered border-[#0000CD] focus:border-blue-600 focus:ring-blue-600"
                        required>
                </div>

                <!-- Password -->
                <div>
                    <label class="block text-gray-700 mb-1">รหัสผ่าน</label>
                    <input type="password" name="password" placeholder="กรอกรหัสผ่าน"
                        class="w-full input input-bordered border-[#0000CD] focus:border-blue-600 focus:ring-blue-600"
                        required>
                </div>

                <!-- Remember + Forgot -->
                <div class="flex items-center justify-between text-sm">
                    <label class="flex items-center gap-2">
                        <input type="checkbox" class="checkbox checkbox-primary checkbox-sm" />
                        <span>จดจำฉัน</span>
                    </label>
                    <a href="#" class="text-[#0000CD] hover:underline">ลืมรหัสผ่าน?</a>
                </div>

                <!-- Login Button -->
                <button type="submit"
                    class="w-full bg-[#0000CD] text-white py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300">
                    เข้าสู่ระบบ
                </button>

                <!-- Error Message (PHP) -->
                <?php if (!empty($error)) { ?>
                    <p class="text-red-500 text-sm mt-2">
                        <?php echo $error; ?>
                    </p>
                <?php } ?>
            </form>

            <!-- Register Link -->
            <p class="mt-6 text-center text-sm text-gray-600">
                ยังไม่มีบัญชี?
                <a href="#" class="text-[#0000CD] font-semibold hover:underline">สมัครสมาชิก</a>
            </p>
        </div>
    </div>

    <!-- Footer -->
    <footer class="text-center text-gray-500 text-sm py-4">
        © 2025 G-EOC CRI. All rights reserved.
    </footer>

</body>

</html>