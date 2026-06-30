-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Jun 29, 2026 at 08:35 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ModuleWings`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(191) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role_id` tinyint(3) UNSIGNED NOT NULL,
  `profile` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `last_login_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `name`, `email`, `password`, `role_id`, `profile`, `is_active`, `last_login_at`, `created_at`, `updated_at`) VALUES
(2, 'Mohammad Saad', 'mscoder50@gmail.com', 'Hello@mscoder50', 2, '2.png', 1, NULL, '2026-03-13 21:35:48', '2026-04-11 13:31:53'),
(3, 'Danish A', 'designerdanish4@gmail.com', 'realdanish.a', 1, '3.png', 1, NULL, '2026-03-13 21:40:44', '2026-04-11 13:31:58');

-- --------------------------------------------------------

--
-- Table structure for table `invoices`
--

CREATE TABLE `invoices` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `order_id` int(10) UNSIGNED NOT NULL,
  `created_by_admin_id` int(10) UNSIGNED NOT NULL,
  `verified_by_admin_id` int(10) UNSIGNED DEFAULT NULL,
  `verified_at` datetime DEFAULT NULL,
  `invoice_code` varchar(20) NOT NULL,
  `invoice_sequence` int(10) UNSIGNED NOT NULL,
  `order_code` varchar(10) NOT NULL,
  `invoice_date` date NOT NULL,
  `due_date` date NOT NULL,
  `bill_to_name` varchar(150) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL DEFAULT 0.00,
  `tax_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `total_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `status` enum('draft','paid','unpaid','overdue') NOT NULL DEFAULT 'draft',
  `remark` text DEFAULT NULL,
  `advance_received` decimal(10,2) NOT NULL DEFAULT 0.00,
  `discount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `invoices`
--

INSERT INTO `invoices` (`id`, `user_id`, `order_id`, `created_by_admin_id`, `verified_by_admin_id`, `verified_at`, `invoice_code`, `invoice_sequence`, `order_code`, `invoice_date`, `due_date`, `bill_to_name`, `subject`, `subtotal`, `tax_amount`, `total_amount`, `status`, `remark`, `advance_received`, `discount`, `created_at`, `updated_at`) VALUES
(1, 2, 2, 2, 3, '2026-03-14 21:55:11', 'DH0001', 1, 'I003', '2026-03-14', '2026-04-02', 'Dhruv', 'Vid', 510.00, 0.00, 360.00, 'draft', 'Perfection', 140.00, 10.00, '2026-03-14 15:10:54', '2026-04-28 13:28:27'),
(2, 1, 1, 2, 3, '2026-03-15 12:47:35', 'LC0002', 2, 'V003', '2026-03-15', '2026-03-27', 'Mr Lakshay Chaudhry', 'Invoice For Xtz', 27000.00, 0.00, 16000.00, 'overdue', 'Thanks For Trusting Our Services.', 10000.00, 1000.00, '2026-03-15 12:46:38', '2026-04-28 17:13:35'),
(3, 1, 1, 2, 3, '2026-03-19 22:06:41', 'LC0003', 3, 'V003', '2026-03-15', '2026-03-27', 'Mr Lakshay Chaudhry', 'Invoice For Xtz', 27000.00, 0.00, 16000.00, 'draft', 'Thanks For Trusting Our Services.', 10000.00, 1000.00, '2026-03-15 12:47:59', '2026-04-28 13:44:47'),
(4, 2, 2, 2, 3, '2026-03-15 20:59:55', 'DH0008', 8, 'I003', '2026-03-15', '2026-04-03', 'Dhruv', '01 Video  & Thumbnail Related To Epstien Files', 14000.00, 0.00, 10600.00, 'overdue', 'Thanks For Trusting Our Services.', 2000.00, 10.00, '2026-03-15 20:58:26', '2026-05-01 16:28:03'),
(5, 2, 2, 2, 3, '2026-03-19 21:44:55', 'DH0005', 5, 'I003', '2026-03-19', '2026-03-26', 'Dhruv', 'xyz', 1000.00, 0.00, 1000.00, 'paid', 'Thanks For Trusting Our Services.', 0.00, 0.00, '2026-03-19 21:44:16', '2026-04-28 13:45:04'),
(6, 2, 3, 2, 3, '2026-03-23 20:21:25', 'DH0006', 6, 'I004', '2026-03-19', '2026-04-02', 'Dhruv', 'Blehhh', 43005.98, 0.00, 21402.99, 'draft', 'Thanks For Trusting Our Services.', 100.00, 50.00, '2026-03-23 20:20:28', '2026-06-04 19:35:10'),
(7, 2, 2, 2, NULL, NULL, 'DH0007', 7, 'I003', '2026-04-27', '2026-04-29', 'Dhruv', 'Nothing Much jusst for testing purposes', 2000.00, 0.00, 1975.00, 'overdue', '', 20.00, 5.00, '2026-04-27 14:18:35', '2026-04-30 14:32:59'),
(8, 1, 1, 2, NULL, NULL, 'LC0004', 4, 'V003', '2026-04-30', '2026-05-06', 'Mr Lakshay Chaudhry', 'Nothing Much jusst for testing purposes', 2020.00, 0.00, 1920.00, 'draft', '', 100.00, 0.00, '2026-04-30 15:08:33', '2026-04-30 15:08:33'),
(10, 1, 1, 2, NULL, NULL, 'LC0005', 5, 'V003', '2026-06-04', '2026-07-01', 'Lakshay Chaudhry', '01 Video  & Thumbnail Related To Epstein Files', 3000.00, 0.00, 2350.00, 'draft', 'for trusting our services. Looking forward to working again.', 500.00, 5.00, '2026-06-04 18:33:31', '2026-06-04 18:33:31'),
(71, 1, 1, 3, NULL, NULL, 'INV-101', 101, '', '2026-01-10', '2026-01-24', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 15000.00, 0.00, 15000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:51', '2026-06-24 17:24:51'),
(72, 1, 1, 3, NULL, NULL, 'INV-102', 102, '', '2026-01-20', '2026-02-03', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 12500.00, 0.00, 12500.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:51', '2026-06-24 17:24:51'),
(73, 1, 1, 3, NULL, NULL, 'INV-103', 103, '', '2026-02-05', '2026-02-19', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 30000.00, 0.00, 30000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:51', '2026-06-24 17:24:51'),
(74, 1, 1, 3, NULL, NULL, 'INV-104', 104, '', '2026-02-15', '2026-03-01', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 8000.00, 0.00, 8000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:51', '2026-06-24 17:24:51'),
(75, 1, 1, 3, NULL, NULL, 'INV-105', 105, '', '2026-02-28', '2026-03-14', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 45000.00, 0.00, 45000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:51', '2026-06-24 17:24:51'),
(76, 1, 1, 3, NULL, NULL, 'INV-106', 106, '', '2026-03-10', '2026-03-24', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 22000.00, 0.00, 22000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:51', '2026-06-24 17:24:51'),
(77, 1, 1, 3, NULL, NULL, 'INV-107', 107, '', '2026-03-18', '2026-04-01', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 16000.00, 0.00, 16000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:51', '2026-06-24 17:24:51'),
(78, 1, 1, 3, NULL, NULL, 'INV-108', 108, '', '2026-03-25', '2026-04-08', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 9500.00, 0.00, 9500.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(79, 1, 1, 3, NULL, NULL, 'INV-109', 109, '', '2026-04-05', '2026-04-19', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 50000.00, 0.00, 50000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(80, 1, 1, 3, NULL, NULL, 'INV-110', 110, '', '2026-04-12', '2026-04-26', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 12000.00, 0.00, 12000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(81, 1, 1, 3, NULL, NULL, 'INV-111', 111, '', '2026-04-20', '2026-05-04', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 35000.00, 0.00, 35000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(82, 1, 1, 3, NULL, NULL, 'INV-112', 112, '', '2026-04-28', '2026-05-12', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 18000.00, 0.00, 18000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(83, 1, 1, 3, NULL, NULL, 'INV-113', 113, '', '2026-05-08', '2026-05-22', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 25000.00, 0.00, 25000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(84, 1, 1, 3, NULL, NULL, 'INV-114', 114, '', '2026-05-15', '2026-05-29', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 14000.00, 0.00, 14000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(85, 1, 1, 3, NULL, NULL, 'INV-115', 115, '', '2026-05-22', '2026-06-05', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 29000.00, 0.00, 29000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(86, 1, 1, 3, NULL, NULL, 'INV-116', 116, '', '2026-06-05', '2026-06-19', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 48000.00, 0.00, 48000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(87, 1, 1, 3, NULL, NULL, 'INV-117', 117, '', '2026-06-12', '2026-06-26', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 11000.00, 0.00, 11000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(88, 1, 1, 3, NULL, NULL, 'INV-118', 118, '', '2026-06-18', '2026-07-02', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 32000.00, 0.00, 32000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(89, 1, 1, 3, NULL, NULL, 'INV-119', 119, '', '2026-06-22', '2026-07-06', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 17000.00, 0.00, 17000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52'),
(90, 1, 1, 3, NULL, NULL, 'INV-120', 120, '', '2026-06-25', '2026-07-09', 'Mr Lakshay Chaudhry', 'Dynamic Render Service', 26000.00, 0.00, 26000.00, 'paid', 'Thank you for your business', 0.00, 0.00, '2026-06-24 17:24:52', '2026-06-24 17:24:52');

-- --------------------------------------------------------

--
-- Table structure for table `invoice_items`
--

CREATE TABLE `invoice_items` (
  `id` int(10) UNSIGNED NOT NULL,
  `invoice_id` int(10) UNSIGNED NOT NULL,
  `service_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `quantity` decimal(10,2) NOT NULL DEFAULT 1.00,
  `unit_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `line_total` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `invoice_items`
--

INSERT INTO `invoice_items` (`id`, `invoice_id`, `service_name`, `description`, `quantity`, `unit_price`, `line_total`, `created_at`) VALUES
(1, 1, 'vi', NULL, 1.00, 110.00, 110.00, '2026-03-14 15:10:54'),
(2, 1, 'im', NULL, 2.00, 200.00, 400.00, '2026-03-14 15:10:54'),
(3, 2, '', 'Video xyz topic', 2.00, 1000.00, 2000.00, '2026-03-15 12:46:38'),
(4, 2, '', 'Video yzx', 5.00, 5000.00, 25000.00, '2026-03-15 12:46:38'),
(5, 3, '', 'Video xyz topic', 2.00, 1000.00, 2000.00, '2026-03-15 12:47:59'),
(6, 3, '', 'Video yzx', 5.00, 5000.00, 25000.00, '2026-03-15 12:47:59'),
(9, 5, '', 'yzada', 1.00, 1000.00, 1000.00, '2026-03-19 21:44:16'),
(11, 7, '', 'No 1 vid', 2.00, 1000.00, 2000.00, '2026-04-27 14:18:35'),
(12, 8, '', 'No 1 vid', 1.00, 2020.00, 2020.00, '2026-04-30 15:08:33'),
(27, 4, '', 'Video - Epstien Files', 2.00, 7000.00, 14000.00, '2026-05-01 16:28:03'),
(28, 10, '', 'Video - Epstein Files', 2.00, 1000.00, 2000.00, '2026-06-04 18:33:31'),
(29, 10, '', 'Thumbnail - Epstein Files', 4.00, 250.00, 1000.00, '2026-06-04 18:33:31'),
(30, 6, '', 'Adasasadas', 1.00, 1000.00, 1000.00, '2026-06-04 19:35:10'),
(31, 6, '', 'No 1 vid', 2.00, 21002.99, 42005.98, '2026-06-04 19:35:10'),
(52, 71, '', 'Design & Development', 1.00, 15000.00, 15000.00, '2026-06-24 17:24:51'),
(53, 72, '', 'Design & Development', 1.00, 12500.00, 12500.00, '2026-06-24 17:24:51'),
(54, 73, '', 'Design & Development', 1.00, 30000.00, 30000.00, '2026-06-24 17:24:51'),
(55, 74, '', 'Design & Development', 1.00, 8000.00, 8000.00, '2026-06-24 17:24:51'),
(56, 75, '', 'Design & Development', 1.00, 45000.00, 45000.00, '2026-06-24 17:24:51'),
(57, 76, '', 'Design & Development', 1.00, 22000.00, 22000.00, '2026-06-24 17:24:51'),
(58, 77, '', 'Design & Development', 1.00, 16000.00, 16000.00, '2026-06-24 17:24:51'),
(59, 78, '', 'Design & Development', 1.00, 9500.00, 9500.00, '2026-06-24 17:24:52'),
(60, 79, '', 'Design & Development', 1.00, 50000.00, 50000.00, '2026-06-24 17:24:52'),
(61, 80, '', 'Design & Development', 1.00, 12000.00, 12000.00, '2026-06-24 17:24:52'),
(62, 81, '', 'Design & Development', 1.00, 35000.00, 35000.00, '2026-06-24 17:24:52'),
(63, 82, '', 'Design & Development', 1.00, 18000.00, 18000.00, '2026-06-24 17:24:52'),
(64, 83, '', 'Design & Development', 1.00, 25000.00, 25000.00, '2026-06-24 17:24:52'),
(65, 84, '', 'Design & Development', 1.00, 14000.00, 14000.00, '2026-06-24 17:24:52'),
(66, 85, '', 'Design & Development', 1.00, 29000.00, 29000.00, '2026-06-24 17:24:52'),
(67, 86, '', 'Design & Development', 1.00, 48000.00, 48000.00, '2026-06-24 17:24:52'),
(68, 87, '', 'Design & Development', 1.00, 11000.00, 11000.00, '2026-06-24 17:24:52'),
(69, 88, '', 'Design & Development', 1.00, 32000.00, 32000.00, '2026-06-24 17:24:52'),
(70, 89, '', 'Design & Development', 1.00, 17000.00, 17000.00, '2026-06-24 17:24:52'),
(71, 90, '', 'Design & Development', 1.00, 26000.00, 26000.00, '2026-06-24 17:24:52');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `order_code` varchar(10) NOT NULL,
  `order_type` enum('V','T','I') NOT NULL,
  `service_number` int(10) UNSIGNED NOT NULL,
  `notes` varchar(255) DEFAULT NULL,
  `status` enum('pending','done') NOT NULL DEFAULT 'pending',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `order_code`, `order_type`, `service_number`, `notes`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'V003', 'V', 3, 'Video edit order #3 for Lakshay', 'pending', '2026-03-14 14:52:16', '2026-03-14 14:52:16'),
(2, 2, 'I003', 'I', 3, 'Combined video + thumbnail order #3 for Dhruv', 'pending', '2026-03-14 14:52:16', '2026-03-14 14:52:16'),
(3, 2, 'I004', 'I', 4, 'xyz video', 'pending', '2026-03-14 16:16:23', '2026-03-14 16:16:23');

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` tinyint(3) UNSIGNED NOT NULL,
  `name` varchar(50) NOT NULL,
  `description` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`, `description`) VALUES
(1, 'Superadmin', 'Full access, manage all admins & system'),
(2, 'Manager', 'Can manage non-super admins, verify invoices'),
(3, 'Fresher', 'Basic account management, can generate invoices');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `salutation` varchar(20) DEFAULT NULL,
  `email` varchar(191) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `phone_secondary` varchar(30) DEFAULT NULL,
  `initials` char(2) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `display_name_format` tinyint(3) UNSIGNED NOT NULL DEFAULT 3 COMMENT '1=Salutation F L, 2=L, F, 3=F L',
  `display_name` varchar(150) DEFAULT NULL,
  `customer_type` enum('individual','business') NOT NULL DEFAULT 'individual',
  `company_name` varchar(150) DEFAULT NULL,
  `currency` varchar(10) NOT NULL DEFAULT 'INR',
  `language` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `salutation`, `email`, `phone`, `phone_secondary`, `initials`, `is_active`, `created_at`, `updated_at`, `display_name_format`, `display_name`, `customer_type`, `company_name`, `currency`, `language`) VALUES
(1, 'Lakshay', 'Chaudhry', 'Mr', 'lakshay@example.com', '+91-9000000001', '08882601826', 'LC', 1, '2026-03-14 14:51:18', '2026-03-14 16:10:49', 1, 'Mr Lakshay Chaudhry', 'business', 'Mscoder', 'INR', ''),
(2, 'Dhruv', '', NULL, 'dhruv@example.com', '+91-9000000002', '8840238172', 'DH', 1, '2026-03-14 14:51:18', '2026-03-14 16:03:14', 3, 'Dhruv', 'individual', NULL, 'USD', ''),
(3, 'Aarav', 'Sharma', NULL, 'aarav.sharma@example.com', '+91 98765 43210', NULL, 'AS', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Aarav Sharma', 'business', 'Sharma Tech Solutions', 'INR', ''),
(4, 'Aditi', 'Verma', NULL, 'aditi.v@gmail.com', '+91 91234 56789', NULL, 'AV', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Aditi Verma', 'individual', 'Creative Pulse', 'INR', ''),
(5, 'Ishaan', 'Gupta', NULL, 'ishaan.gupta@outlook.com', '+91 88888 77777', NULL, 'IG', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Ishaan Gupta', 'business', 'Gupta & Sons', 'INR', ''),
(6, 'Meera', 'Nair', NULL, 'meera.nair@example.com', '+91 77777 66666', NULL, 'MN', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Meera Nair', 'business', 'Nair Global Ventures', 'INR', ''),
(7, 'Kabir', 'Singh', NULL, 'k.singh@yahoo.com', '+91 99999 88888', NULL, 'KS', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Kabir Singh', 'individual', NULL, 'INR', ''),
(8, 'Ananya', 'Iyer', NULL, 'ananya.iyer@example.com', '+91 66666 55555', NULL, 'AI', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Ananya Iyer', 'business', 'Iyer Digital Media', 'INR', ''),
(9, 'Vihaan', 'Reddy', NULL, 'vihaan.r@gmail.com', '+91 55555 44444', NULL, 'VR', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Vihaan Reddy', 'individual', NULL, 'INR', ''),
(10, 'Sia', 'Kapoor', NULL, 'sia.kapoor@example.com', '+91 44444 33333', NULL, 'SK', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Sia Kapoor', 'business', 'Kapoor Fashion House', 'INR', ''),
(11, 'Arjun', 'Mehta', NULL, 'arjun.mehta@outlook.com', '+91 33333 22222', NULL, 'AM', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Arjun Mehta', 'business', 'Mehta Logistics', 'INR', ''),
(12, 'Zoya', 'Khan', NULL, 'zoya.khan@example.com', '+91 22222 11111', NULL, 'ZK', 1, '2026-05-01 17:03:48', '2026-05-01 17:03:48', 3, 'Zoya Khan', 'business', 'Khan Associates', 'INR', ''),
(13, 'Dev', 'Malhotra', NULL, 'dev.m@example.com', '+91 98989 12345', NULL, 'DM', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Dev Malhotra', 'business', 'Malhotra Logistics', 'INR', ''),
(14, 'Riya', 'Sen', NULL, 'riya.sen@gmail.com', '+91 91919 23456', NULL, 'RS', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Riya Sen', 'individual', NULL, 'INR', ''),
(15, 'Rahul', 'Bose', NULL, 'r.bose@outlook.com', '+91 82828 34567', NULL, 'RB', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Rahul Bose', 'business', 'Bose Enterprises', 'INR', ''),
(16, 'Sanya', 'Malhotra', NULL, 'sanya.m@example.com', '+91 73737 45678', NULL, 'SM', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Sanya Malhotra', 'business', 'Sanya Designs', 'INR', ''),
(17, 'Aryan', 'Khanna', NULL, 'aryan.k@yahoo.com', '+91 64646 56789', NULL, 'AK', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Aryan Khanna', 'business', 'Khanna Steels', 'INR', ''),
(18, 'Tara', 'Sutaria', NULL, 'tara.s@example.com', '+91 55555 67890', NULL, 'TS', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Tara Sutaria', 'business', 'Sutaria Studios', 'INR', ''),
(19, 'Karan', 'Johar', NULL, 'karan.j@gmail.com', '+91 46464 78901', NULL, 'KJ', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Karan Johar', 'business', 'Dharma Productions', 'INR', ''),
(20, 'Kiara', 'Advani', NULL, 'kiara.a@example.com', '+91 37373 89012', NULL, 'KA', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Kiara Advani', 'individual', NULL, 'INR', ''),
(21, 'Sid', 'Malhotra', NULL, 'sid.m@outlook.com', '+91 28282 90123', NULL, 'SM', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Sid Malhotra', 'business', 'Sid Marketing', 'INR', ''),
(22, 'Janhvi', 'Kapoor', NULL, 'janhvi.k@example.com', '+91 19191 01234', NULL, 'JK', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Janhvi Kapoor', 'business', 'Kapoor Arts', 'INR', ''),
(23, 'Varun', 'Dhawan', NULL, 'varun.d@gmail.com', '+91 90909 12345', NULL, 'VD', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Varun Dhawan', 'business', 'Dhawan Fitness', 'INR', ''),
(24, 'Sara', 'Ali', NULL, 'sara.a@example.com', '+91 81818 23456', NULL, 'SA', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Sara Ali', 'individual', NULL, 'INR', ''),
(25, 'Kartik', 'Aaryan', NULL, 'kartik.a@yahoo.com', '+91 72727 34567', NULL, 'KA', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Kartik Aaryan', 'business', 'Aaryan Vlogs', 'INR', ''),
(26, 'Kriti', 'Sanon', NULL, 'kriti.s@example.com', '+91 63636 45678', NULL, 'KS', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Kriti Sanon', 'business', 'Sanon Skincare', 'INR', ''),
(27, 'Tiger', 'Shroff', NULL, 'tiger.s@gmail.com', '+91 54545 56789', NULL, 'TS', 1, '2026-05-03 20:19:11', '2026-05-03 20:19:11', 3, 'Tiger Shroff', 'business', 'Tiger MMA', 'INR', '');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `fk_admins_role` (`role_id`);

--
-- Indexes for table `invoices`
--
ALTER TABLE `invoices`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `invoice_code` (`invoice_code`),
  ADD KEY `fk_invoices_user` (`user_id`),
  ADD KEY `fk_invoices_order` (`order_id`),
  ADD KEY `fk_invoices_created_by_admin` (`created_by_admin_id`),
  ADD KEY `fk_invoices_verified_by_admin` (`verified_by_admin_id`);

--
-- Indexes for table `invoice_items`
--
ALTER TABLE `invoice_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_items_invoice` (`invoice_id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `order_code` (`order_code`),
  ADD KEY `fk_orders_user` (`user_id`),
  ADD KEY `idx_orders_status` (`status`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `invoices`
--
ALTER TABLE `invoices`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=91;

--
-- AUTO_INCREMENT for table `invoice_items`
--
ALTER TABLE `invoice_items`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=72;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` tinyint(3) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `admins`
--
ALTER TABLE `admins`
  ADD CONSTRAINT `fk_admins_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `invoices`
--
ALTER TABLE `invoices`
  ADD CONSTRAINT `fk_invoices_created_by_admin` FOREIGN KEY (`created_by_admin_id`) REFERENCES `admins` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_invoices_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_invoices_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_invoices_verified_by_admin` FOREIGN KEY (`verified_by_admin_id`) REFERENCES `admins` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `invoice_items`
--
ALTER TABLE `invoice_items`
  ADD CONSTRAINT `fk_items_invoice` FOREIGN KEY (`invoice_id`) REFERENCES `invoices` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
