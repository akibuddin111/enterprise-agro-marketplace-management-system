-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: newb2b
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `approvals`
--

DROP TABLE IF EXISTS `approvals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `approvals` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `approval_code` varchar(80) NOT NULL,
  `entity_type` varchar(40) NOT NULL,
  `entity_id` bigint NOT NULL,
  `entity_code` varchar(120) NOT NULL,
  `requested_by` varchar(160) NOT NULL,
  `approval_level` varchar(120) NOT NULL,
  `approval_status` varchar(40) NOT NULL DEFAULT 'PENDING',
  `remarks` varchar(500) DEFAULT NULL,
  `action_by` varchar(160) DEFAULT NULL,
  `action_at` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_approvals_code` (`approval_code`),
  KEY `idx_approvals_entity_type` (`entity_type`),
  KEY `idx_approvals_entity_id` (`entity_id`),
  KEY `idx_approvals_approval_status` (`approval_status`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `approvals`
--

LOCK TABLES `approvals` WRITE;
/*!40000 ALTER TABLE `approvals` DISABLE KEYS */;
INSERT INTO `approvals` VALUES (2,'APPR-ORD-GDAL-001','ORDER',5,'ORD-GDAL-2025-001','Admin Buyer','LEVEL_1_FINANCE','APPROVED','Order approved for creditworthy customer. Payment confirmed.','Finance Manager','2026-05-04 00:00:00','2026-05-04 00:00:00','2026-05-04 00:00:00'),(3,'APPR-ORD-GDAL-002','ORDER',5,'ORD-GDAL-2025-001','Finance Manager','LEVEL_2_OPERATIONS','APPROVED','Inventory confirmed. Order released for processing.','Operations Manager','2026-05-04 00:00:00','2026-05-04 00:00:00','2026-05-04 00:00:00'),(4,'APPR-ORD-NFT-001','ORDER',6,'ORD-NFT-2025-001','Procurement Manager','LEVEL_1_FINANCE','APPROVED','Order approved with partial payment terms. Balance payment arranged.','Finance Manager','2026-05-01 00:00:00','2026-05-01 00:00:00','2026-05-01 00:00:00'),(5,'APPR-ORD-GDAL-003','ORDER',7,'ORD-GDAL-2025-002','Admin Buyer','LEVEL_1_FINANCE','PENDING','Awaiting customer credit verification and payment confirmation.',NULL,NULL,'2026-05-03 00:00:00','2026-05-03 00:00:00'),(6,'APPR-ORD-GDAL-004','ORDER',8,'ORD-GDAL-2025-003','Admin Buyer','LEVEL_1_FINANCE','APPROVED','Order approved for established customer with good credit history.','Finance Manager','2026-04-24 00:00:00','2026-04-24 00:00:00','2026-04-24 00:00:00'),(7,'APPR-ORD-GDAL-005','ORDER',8,'ORD-GDAL-2025-003','Finance Manager','LEVEL_2_OPERATIONS','APPROVED','Inventory available. Order processed and shipped.','Operations Manager','2026-04-24 00:00:00','2026-04-24 00:00:00','2026-04-24 00:00:00'),(8,'APPR-QUOT-GDAL-001','QUOTATION',3,'QUOT-GDAL-2025-001','Sales Executive','LEVEL_1_PRICING','APPROVED','Quotation approved with competitive pricing. Volume discount applied.','Pricing Manager','2026-04-20 00:00:00','2026-04-20 00:00:00','2026-04-20 00:00:00'),(9,'APPR-QUOT-NFT-001','QUOTATION',4,'QUOT-NFT-2025-001','Sales Executive','LEVEL_1_PRICING','APPROVED','Bulk quotation approved. Special bulk pricing applied.','Pricing Manager','2026-04-15 00:00:00','2026-04-15 00:00:00','2026-04-15 00:00:00'),(10,'APPR-QUOT-NFT-002','QUOTATION',6,'QUOT-NFT-2025-002','Sales Executive','LEVEL_1_PRICING','PENDING','Quotation under review. Margin analysis in progress.',NULL,NULL,'2026-04-30 00:00:00','2026-04-30 00:00:00'),(11,'APPR-QUOT-NFT-003','QUOTATION',6,'QUOT-NFT-2025-002','Pricing Manager','LEVEL_2_MANAGEMENT','PENDING','Management approval required for special pricing request.',NULL,NULL,'2026-05-01 00:00:00','2026-05-01 00:00:00'),(12,'APPR-INV-GDAL-001','INVOICE',3,'INV-GDAL-2025-001','Finance Team','LEVEL_1_BILLING','APPROVED','Invoice approved and published. Payment received.','Billing Manager','2026-05-04 00:00:00','2026-05-04 00:00:00','2026-05-04 00:00:00'),(13,'APPR-INV-GDAL-002','INVOICE',6,'INV-GDAL-2025-002','Finance Team','LEVEL_1_BILLING','PENDING','Draft invoice pending review. Order payment confirmation required.',NULL,NULL,'2026-05-03 00:00:00','2026-05-03 00:00:00'),(14,'APPR-PROD-NEW-001','PRODUCT',4,'PROD-HYB-RICE-001','Product Manager','LEVEL_1_CATALOG','APPROVED','New product approved for marketplace. Agricultural quality verified.','Catalog Manager','2026-04-10 00:00:00','2026-04-10 00:00:00','2026-04-10 00:00:00'),(15,'APPR-QUOT-NFT-004','QUOTATION',6,'QUOT-NFT-2025-002','Sales Executive','LEVEL_2_MANAGEMENT','REJECTED','Pricing request rejected. Requested discount below minimum margin requirements.','Management','2026-05-04 00:00:00','2026-05-04 00:00:00','2026-05-04 00:00:00'),(16,'APPR-VEN-ASH-001','VENDOR',1,'VEN-ASH','Vendor Management Team','LEVEL_1_COMPLIANCE','APPROVED','Vendor onboarding approved. Compliance verification completed.','Compliance Manager','2026-03-06 00:00:00','2026-03-06 00:00:00','2026-03-06 00:00:00'),(17,'APPR-VEN-ASH-002','VENDOR',1,'VEN-ASH','Compliance Manager','LEVEL_2_MANAGEMENT','APPROVED','Vendor approved for marketplace. Contract terms finalized.','Management','2026-03-08 00:00:00','2026-03-08 00:00:00','2026-03-08 00:00:00'),(18,'APPR-SHP-GDAL-001','SHIPMENT',2,'SHP-GDAL-2025-003','Logistics Coordinator','LEVEL_1_LOGISTICS','APPROVED','Emergency courier change approved. Original transport unavailable.','Logistics Manager','2026-04-25 00:00:00','2026-04-25 00:00:00','2026-04-25 00:00:00');
/*!40000 ALTER TABLE `approvals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `brands`
--

DROP TABLE IF EXISTS `brands`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `brands` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `brand_code` varchar(80) NOT NULL,
  `name` varchar(160) NOT NULL,
  `slug` varchar(180) DEFAULT NULL,
  `description` varchar(500) DEFAULT NULL,
  `logo_url` varchar(500) DEFAULT NULL,
  `approval_status` varchar(40) NOT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `brand_code` (`brand_code`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `brands`
--

LOCK TABLES `brands` WRITE;
/*!40000 ALTER TABLE `brands` DISABLE KEYS */;
INSERT INTO `brands` VALUES (1,'BR-KS-SELECT','KrishiSheba Select','krishisheba-select','KrishiSheba marketplace selected brand',NULL,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(2,'BR-AGROPRO','AgroPro','agropro','Agro input supplier brand',NULL,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(3,'BR-SYN','Syngenta','syngenta','',NULL,'APPROVED','ACTIVE','2026-05-03 10:30:15','2026-05-03 10:30:15'),(4,'BR-LAL','Lal Teer','lal-teer','',NULL,'APPROVED','ACTIVE','2026-05-03 10:31:06','2026-05-03 10:31:06'),(5,'BR-ACI','ACI Ltd','aci-ltd','',NULL,'APPROVED','ACTIVE','2026-05-03 10:37:43','2026-05-03 10:37:43'),(6,'BR-SQURE','Squre ltd','squre-ltd','',NULL,'APPROVED','ACTIVE','2026-05-03 10:38:39','2026-05-03 10:38:39'),(7,'BR-ISP','Ispahani Ltd','ispahani-ltd','',NULL,'APPROVED','ACTIVE','2026-05-03 10:39:31','2026-05-03 10:39:31');
/*!40000 ALTER TABLE `brands` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `buyers`
--

DROP TABLE IF EXISTS `buyers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `buyers` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `buyer_code` varchar(80) NOT NULL,
  `buyer_name` varchar(180) NOT NULL,
  `buyer_type` varchar(40) NOT NULL,
  `contact_person` varchar(160) NOT NULL,
  `phone` varchar(60) NOT NULL,
  `email` varchar(160) DEFAULT NULL,
  `address` varchar(500) DEFAULT NULL,
  `district` varchar(80) DEFAULT NULL,
  `division` varchar(80) DEFAULT NULL,
  `trade_license_no` varchar(120) DEFAULT NULL,
  `tin_no` varchar(120) DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `buyer_code` (`buyer_code`),
  UNIQUE KEY `uk_buyer_email` (`email`),
  KEY `idx_buyers_status` (`status`),
  KEY `idx_buyers_buyer_type` (`buyer_type`),
  KEY `idx_buyers_division` (`division`),
  KEY `idx_buyers_district` (`district`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `buyers`
--

LOCK TABLES `buyers` WRITE;
/*!40000 ALTER TABLE `buyers` DISABLE KEYS */;
INSERT INTO `buyers` VALUES (1,'BUY-0001','Krishi Udyog Limited','WHOLESALER','Md. Rahim Uddin','+880171234567','rahim@krishitudoyog.com','Warehouse #12, Krishi Market, Kawran Bazar','Dhaka','Dhaka','TRL-2023-45892','458291034567','ACTIVE','2026-05-08 19:23:11','2026-05-08 19:23:11'),(2,'BUY-0002','Green Horizon Agro Farm','AGRO_FARM','Abdul Karim','+880181234567','greenhorizon@gmail.com','Village: Shibpur, Union: Shibpur','Bogra','Rajshahi','TRL-2022-38475','384751234567','ACTIVE','2026-05-08 19:23:11','2026-05-08 19:23:11'),(3,'BUY-0003','Rural Agricultural Development Society','NGO','Fatema Begum','+880191234567','rads.ngo@yahoo.com','Office 3B, Agricultural Training Center','Jessore','Khulna','NGO-2021-84756','847562345678','ACTIVE','2026-05-08 19:23:11','2026-05-08 19:23:11'),(4,'BUY-0004','Bangladesh Agricultural Research Institute','INSTITUTION','Dr. Kamal Hossain','+880151234567','bari.research@bari.gov.bd','Joydebpur, Gazipur','Gazipur','Dhaka','GOV-2020-12345','123456789012','ACTIVE','2026-05-08 19:23:11','2026-05-08 19:23:11'),(5,'BUY-0005','Sonali Agricultural Traders','RETAILER','Jamal Ahmed','+880131234567','sonali.traders@hotmail.com','Shop 45-46, Seed Market, Khamarbari','Comilla','Chittagong','TRL-2023-29384','293843456789','PENDING','2026-05-08 19:23:11','2026-05-08 19:23:11'),(6,'BUY-1779880731743','New Test Company 1779880731','RETAILER','New Test User','+880171234567','newtest1779880731@example.com','123 Test Street','Dhaka','Dhaka',NULL,NULL,'PENDING','2026-05-27 11:18:52','2026-05-27 11:18:52'),(7,'BUY-0007','Md Nakib','RETAILER','Nakib','01789795536',NULL,'East Medda, Brahmanbaria','Brahmanbaria',NULL,NULL,NULL,'PENDING','2026-06-18 13:23:58','2026-06-18 13:23:58');
/*!40000 ALTER TABLE `buyers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cart_items`
--

DROP TABLE IF EXISTS `cart_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `cart_id` bigint DEFAULT NULL,
  `product_id` bigint DEFAULT NULL,
  `product_variant_id` bigint DEFAULT NULL,
  `quantity` int NOT NULL,
  `unit_price` decimal(38,2) DEFAULT NULL,
  `discount_amount` decimal(38,2) DEFAULT NULL,
  `tax_amount` decimal(38,2) DEFAULT NULL,
  `line_total` decimal(38,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_cart_items_product` (`product_id`),
  KEY `idx_cart_items_cart_id` (`cart_id`),
  KEY `idx_cart_items_variant_id` (`product_variant_id`),
  CONSTRAINT `fk_cart_items_cart` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`),
  CONSTRAINT `fk_cart_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  CONSTRAINT `fk_cart_items_variant` FOREIGN KEY (`product_variant_id`) REFERENCES `product_variants` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart_items`
--

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
INSERT INTO `cart_items` VALUES (2,2,4,3,10,550.00,55.00,0.00,5495.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(3,2,8,9,5,550.00,27.50,0.00,2722.50,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(4,2,10,12,3,850.00,42.50,0.00,2550.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(5,3,5,5,8,1600.00,160.00,0.00,12720.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(6,3,9,10,20,650.00,130.00,0.00,12900.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(7,3,11,14,4,650.00,32.50,0.00,2570.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(8,3,13,17,2,1200.00,120.00,0.00,2280.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(9,4,6,6,3,250.00,12.50,0.00,735.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(10,4,7,7,2,80.00,4.00,0.00,158.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(11,4,12,15,1,280.00,0.00,0.00,280.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(12,5,5,4,15,350.00,52.50,0.00,5197.50,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(13,5,8,8,20,120.00,24.00,0.00,2280.00,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(14,5,11,13,5,350.00,17.50,0.00,1732.50,'2026-05-05 07:12:38','2026-05-05 07:12:38'),(29,1,14,1003,1,2000.00,0.00,0.00,2000.00,'2026-05-11 20:32:57','2026-05-11 20:32:57'),(44,999,12,16,1,520.00,0.00,0.00,520.00,'2026-07-07 19:37:23','2026-07-07 19:37:23');
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cart_records`
--

DROP TABLE IF EXISTS `cart_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart_records`
--

LOCK TABLES `cart_records` WRITE;
/*!40000 ALTER TABLE `cart_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `cart_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carts`
--

DROP TABLE IF EXISTS `carts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carts` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `cart_code` varchar(80) NOT NULL,
  `company_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  `user_name` varchar(160) DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `cart_code` (`cart_code`),
  KEY `idx_carts_company_id` (`company_id`),
  CONSTRAINT `fk_carts_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=1000 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carts`
--

LOCK TABLES `carts` WRITE;
/*!40000 ALTER TABLE `carts` DISABLE KEYS */;
INSERT INTO `carts` VALUES (1,'CRT-SMOKE-1987661200',1,101,'Procurement Officer','ACTIVE','2026-05-01 19:53:34','2026-05-01 19:53:34'),(2,'CART-GDAL-001',1,1,'Admin Buyer','ACTIVE','2026-05-05 07:12:38','2026-05-05 07:12:38'),(3,'CART-NFT-001',2,2,'Procurement Manager','ACTIVE','2026-05-05 07:12:38','2026-05-05 07:12:38'),(4,'CART-GDAL-002',1,3,'Farmer Rahim','ACTIVE','2026-05-05 07:12:38','2026-05-05 07:12:38'),(5,'CART-GDAL-003',1,1,'Admin Buyer','ACTIVE','2026-05-05 07:12:38','2026-05-05 07:12:38'),(996,'CART-TEST-996',1,1,'Test User 1','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(997,'CART-TEST-997',1,1,'Test User 1','CONVERTED','2026-05-10 20:45:17','2026-05-10 21:04:50'),(998,'CART-TEST-998',1,1,'Test User 1','CONVERTED','2026-05-10 20:45:17','2026-05-10 20:48:17'),(999,'CART-TEST-999',1,1,'Test User 1','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17');
/*!40000 ALTER TABLE `carts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `catalog_records`
--

DROP TABLE IF EXISTS `catalog_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `catalog_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `catalog_records`
--

LOCK TABLES `catalog_records` WRITE;
/*!40000 ALTER TABLE `catalog_records` DISABLE KEYS */;
INSERT INTO `catalog_records` VALUES (1,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Seeds\",\"code\":\"CAT-SEEDS\",\"description\":\"Seed and planting material\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','category'),(2,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Fertilizers\",\"code\":\"CAT-FERTILIZERS\",\"description\":\"Crop nutrition and soil inputs\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','category'),(3,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Crop Protection\",\"code\":\"CAT-CROP-PROTECTION\",\"description\":\"Pest and disease management inputs\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','category'),(4,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Hybrid Seeds\",\"code\":\"SUB-HYBRID-SEEDS\",\"categoryName\":\"Seeds\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','subcategory'),(5,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Organic Fertilizer\",\"code\":\"SUB-ORGANIC-FERTILIZER\",\"categoryName\":\"Fertilizers\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','subcategory'),(6,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Bio Pesticide\",\"code\":\"SUB-BIO-PESTICIDE\",\"categoryName\":\"Crop Protection\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','subcategory'),(7,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"KrishiSheba Select\",\"code\":\"BR-KS-SELECT\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','brand'),(8,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"AgroPro\",\"code\":\"BR-AGROPRO\",\"status\":\"ACTIVE\",\"approvalStatus\":\"APPROVED\"}','brand'),(9,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Kilogram\",\"code\":\"KG\",\"symbol\":\"kg\",\"status\":\"ACTIVE\"}','unit'),(10,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Liter\",\"code\":\"LTR\",\"symbol\":\"L\",\"status\":\"ACTIVE\"}','unit'),(11,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Piece\",\"code\":\"PCS\",\"symbol\":\"pcs\",\"status\":\"ACTIVE\"}','unit'),(12,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Pack Size\",\"code\":\"ATTR-PACK-SIZE\",\"status\":\"ACTIVE\"}','productAttribute'),(13,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Crop Type\",\"code\":\"ATTR-CROP-TYPE\",\"status\":\"ACTIVE\"}','productAttribute'),(14,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"attributeName\":\"Pack Size\",\"value\":\"1 kg\",\"status\":\"ACTIVE\"}','productAttributeValue'),(15,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"attributeName\":\"Pack Size\",\"value\":\"5 kg\",\"status\":\"ACTIVE\"}','productAttributeValue');
/*!40000 ALTER TABLE `catalog_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `category_code` varchar(80) NOT NULL,
  `name` varchar(160) NOT NULL,
  `slug` varchar(180) DEFAULT NULL,
  `description` varchar(500) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `sort_order` int DEFAULT NULL,
  `approval_status` varchar(40) NOT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `category_code` (`category_code`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'CAT-SEEDS','Seeds','seeds','Seed and planting material',NULL,1,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(2,'CAT-FERTILIZERS','Fertilizers','fertilizers','Crop nutrition and soil inputs',NULL,2,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(3,'CAT-CROP-PROTECTION','Crop Protection','crop-protection','Pest and disease management inputs',NULL,3,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(6,'CAT-EQU','Equipment','equipment','','',1,'APPROVED','ACTIVE','2026-05-01 19:04:29','2026-05-01 19:04:50'),(7,'CAT-GR','Growth Regulators','Growth Regulators','','',3,'APPROVED','ACTIVE','2026-05-02 08:31:44','2026-05-02 08:32:11'),(8,'CAT-IRR','Irrigation','Irrigation Items','','',6,'APPROVED','ACTIVE','2026-05-02 08:32:52','2026-05-02 08:32:52'),(9,'CAT-GAR','Gardening','Gardening Items','','',7,'APPROVED','ACTIVE','2026-05-02 08:33:37','2026-05-02 08:33:37'),(10,'CAT-OF','Organic Farming','OrganicFarming','','',10,'APPROVED','ACTIVE','2026-05-02 08:35:42','2026-05-02 08:35:42');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `companies`
--

DROP TABLE IF EXISTS `companies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `companies` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_code` varchar(80) NOT NULL,
  `company_name` varchar(180) NOT NULL,
  `company_type` varchar(40) NOT NULL,
  `trade_license_no` varchar(120) DEFAULT NULL,
  `tin_no` varchar(120) DEFAULT NULL,
  `bin_no` varchar(120) DEFAULT NULL,
  `email` varchar(160) DEFAULT NULL,
  `phone` varchar(60) DEFAULT NULL,
  `website` varchar(200) DEFAULT NULL,
  `country` varchar(80) DEFAULT NULL,
  `division` varchar(80) DEFAULT NULL,
  `district` varchar(80) DEFAULT NULL,
  `upazila` varchar(80) DEFAULT NULL,
  `address_line` varchar(500) DEFAULT NULL,
  `address_line_2` varchar(500) DEFAULT NULL,
  `city` varchar(120) DEFAULT NULL,
  `postal_code` varchar(40) DEFAULT NULL,
  `logo_url` varchar(500) DEFAULT NULL,
  `contact_person_name` varchar(160) DEFAULT NULL,
  `contact_person_phone` varchar(60) DEFAULT NULL,
  `contact_person_email` varchar(160) DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `company_code` (`company_code`),
  KEY `idx_companies_type` (`company_type`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `companies`
--

LOCK TABLES `companies` WRITE;
/*!40000 ALTER TABLE `companies` DISABLE KEYS */;
INSERT INTO `companies` VALUES (1,'COMP-GDAL','Green Delta Agro Ltd','BUYER',NULL,NULL,NULL,'buyer@example.com','+8801700000001',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Admin Buyer',NULL,NULL,'ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(2,'COMP-NFT','North Field Traders','BUYER',NULL,NULL,NULL,'procurement@example.com','+8801700000002',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Procurement Manager',NULL,NULL,'ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(3,'COMP-001','Syngenta','VENDOR','TL-2026-001','72358972389',NULL,'syngenta@gmail.com','01788665544',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-05-01 19:00:00','2026-05-01 19:00:00'),(4,'COMP-ACI','ACI Ltd','VENDOR','TL-2026-02','113344226655',NULL,'aci@gmail.com','01877665544',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-05-02 00:31:49','2026-05-02 00:31:49'),(5,'COMP-ISP','Ispahani Agro','VENDOR','TL-2026-03','4422551166',NULL,'ispahani@gmail.com','01788665522',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-05-02 00:35:46','2026-05-02 00:35:46'),(6,'COMP-LAL','Lal Teer','VENDOR','TL-2026-04','887722927733',NULL,'laltir@gmail.com','01322334455',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-05-02 00:37:51','2026-05-02 00:37:51'),(7,'COMP-BRAC','BRAC Seed and Agro Enterprise','VENDOR','TL-2026-05','8877266253475',NULL,'bracseed@gmail.com','01977663822',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-05-02 00:54:03','2026-05-02 00:54:03'),(8,'COMP-NAHAR','Nahar Agro','VENDOR','TL-2026-06','77553727627686',NULL,'naharagro@gmail.com','01499887766',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-05-02 00:57:19','2026-05-02 00:57:19'),(9,'COMP-SS','Supreme Seed Ltd','VENDOR','TL-2026-10','9768766655434',NULL,'supreme@gmail.com','01787553422',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-05-02 11:40:13','2026-05-02 11:40:13'),(10,'COm-005','Sobuj Agro ltd','VENDOR','876485687638','45765634783645876',NULL,'subuj@gmail.com','0178979536',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-06-19 03:55:31','2026-06-29 07:36:30'),(11,'COM-0003','Green Valley Agro Ltd.','BUYER','TRD-2026-0001','TIN-2026-0001',NULL,'contact@greenvalleyagro.com','+8801700000000',NULL,'Bangladesh',NULL,NULL,NULL,NULL,NULL,'Dhaka',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-06-28 18:30:32','2026-06-28 18:30:32');
/*!40000 ALTER TABLE `companies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company_records`
--

DROP TABLE IF EXISTS `company_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_records`
--

LOCK TABLES `company_records` WRITE;
/*!40000 ALTER TABLE `company_records` DISABLE KEYS */;
INSERT INTO `company_records` VALUES (1,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Green Delta Agro Ltd\",\"code\":\"COMP-GDAL\",\"companyType\":\"BUYER\",\"status\":\"ACTIVE\",\"contactPerson\":\"Admin Buyer\",\"phone\":\"+8801700000001\",\"email\":\"buyer@example.com\"}','company'),(2,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"North Field Traders\",\"code\":\"COMP-NFT\",\"companyType\":\"BUYER\",\"status\":\"ACTIVE\",\"contactPerson\":\"Procurement Manager\",\"phone\":\"+8801700000002\",\"email\":\"procurement@example.com\"}','company');
/*!40000 ALTER TABLE `company_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `flyway_schema_history`
--

DROP TABLE IF EXISTS `flyway_schema_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `flyway_schema_history` (
  `installed_rank` int NOT NULL,
  `version` varchar(50) DEFAULT NULL,
  `description` varchar(200) NOT NULL,
  `type` varchar(20) NOT NULL,
  `script` varchar(1000) NOT NULL,
  `checksum` int DEFAULT NULL,
  `installed_by` varchar(100) NOT NULL,
  `installed_on` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `execution_time` int NOT NULL,
  `success` tinyint(1) NOT NULL,
  PRIMARY KEY (`installed_rank`),
  KEY `flyway_schema_history_s_idx` (`success`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `flyway_schema_history`
--

LOCK TABLES `flyway_schema_history` WRITE;
/*!40000 ALTER TABLE `flyway_schema_history` DISABLE KEYS */;
INSERT INTO `flyway_schema_history` VALUES (1,'1','<< Flyway Baseline >>','BASELINE','<< Flyway Baseline >>',NULL,'root','2026-05-01 16:30:54',0,1),(2,'2','seed baseline dropdown data','SQL','V2__seed_baseline_dropdown_data.sql',-1781570219,'root','2026-05-01 16:30:54',22,1),(3,'3','create relational company vendor catalog','SQL','V3__create_relational_company_vendor_catalog.sql',243870224,'root','2026-05-01 17:00:20',626,1),(4,'4','create relational product tables','SQL','V4__create_relational_product_tables.sql',-572487646,'root','2026-05-01 17:18:17',506,1),(5,'5','create relational inventory tables','SQL','V5__create_relational_inventory_tables.sql',616563666,'root','2026-05-01 17:24:13',335,1),(6,'6','create relational cart tables','SQL','V6__create_relational_cart_tables.sql',-515811798,'root','2026-05-01 19:51:54',490,1),(7,'7','create relational quotation tables','SQL','V7__create_relational_quotation_tables.sql',789472584,'root','2026-05-01 20:19:10',410,1),(8,'8','create relational order tables','SQL','V8__create_relational_order_tables.sql',1150572983,'root','2026-05-01 20:29:04',425,1),(9,'9','create relational invoice tables','SQL','V9__create_relational_invoice_tables.sql',-868036571,'root','2026-05-01 20:37:37',415,1),(10,'10','create relational payment tables','SQL','V10__create_relational_payment_tables.sql',1741056914,'root','2026-05-01 20:47:13',608,1),(11,'11','create relational shipment tables','SQL','V11__create_relational_shipment_tables.sql',266989223,'root','2026-05-01 20:54:34',692,1),(12,'12','create relational workflow approvals','SQL','V12__create_relational_workflow_approvals.sql',-402301209,'root','2026-05-01 21:00:11',197,1),(13,'13','create relational iam tables','SQL','V13__create_relational_iam_tables.sql',1395205803,'root','2026-05-04 08:36:10',580,1),(14,'14','add unique constraints to iam assignment tables','SQL','V14__add_unique_constraints_to_iam_assignment_tables.sql',2065637535,'root','2026-05-04 08:46:28',181,1),(15,'15','seed auth login users','SQL','V15__seed_auth_login_users.sql',-579147322,'root','2026-05-04 09:54:16',47,1),(16,'16','seed authorization permissions','SQL','V16__seed_authorization_permissions.sql',-1040247324,'root','2026-05-04 10:00:33',70,1),(17,'17','seed agricultural products','SQL','V17__seed_agricultural_products.sql',-203499359,'root','2026-05-05 06:43:54',46,1),(18,'18','seed inventory data','SQL','V18__seed_inventory_data.sql',-1527666878,'root','2026-05-05 06:58:15',124,1),(19,'19','seed cart data','SQL','V19__seed_cart_data.sql',472533244,'root','2026-05-05 07:12:38',122,1),(20,'20','seed quotation data','SQL','V20__seed_quotation_data.sql',-1470148910,'root','2026-05-05 07:12:38',68,1),(21,'21','seed order data','SQL','V21__seed_order_data.sql',2093201144,'root','2026-05-05 07:12:38',52,1),(22,'22','seed invoice data','SQL','V22__seed_invoice_data.sql',-1919572240,'root','2026-05-05 07:12:38',36,1),(23,'23','seed shipment data','SQL','V23__seed_shipment_data.sql',-1037358494,'root','2026-05-05 07:12:38',82,1),(24,'24','seed payment data','SQL','V24__seed_payment_data.sql',481093830,'root','2026-05-05 07:32:10',86,1),(25,'25','seed approval workflow data','SQL','V25__seed_approval_workflow_data.sql',-1724548682,'root','2026-05-05 07:32:10',44,1),(26,'26','create buyers table','SQL','V26__create_buyers_table.sql',-871251896,'root','2026-05-08 19:23:11',276,1),(27,'27','seed buyers data','SQL','V27__seed_buyers_data.sql',-664295271,'root','2026-05-08 19:23:11',13,1);
/*!40000 ALTER TABLE `flyway_schema_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inventory_levels`
--

DROP TABLE IF EXISTS `inventory_levels`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inventory_levels` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `product_id` bigint DEFAULT NULL,
  `product_variant_id` bigint DEFAULT NULL,
  `warehouse_id` bigint DEFAULT NULL,
  `available_qty` int NOT NULL,
  `reserved_qty` int NOT NULL,
  `damaged_qty` int NOT NULL,
  `reorder_level` int NOT NULL,
  `lifecycle_status` varchar(40) NOT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_inventory_levels_product` (`product_id`),
  KEY `idx_inventory_levels_warehouse_id` (`warehouse_id`),
  KEY `idx_inventory_levels_product_variant_id` (`product_variant_id`),
  CONSTRAINT `fk_inventory_levels_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  CONSTRAINT `fk_inventory_levels_variant` FOREIGN KEY (`product_variant_id`) REFERENCES `product_variants` (`id`),
  CONSTRAINT `fk_inventory_levels_warehouse` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inventory_levels`
--

LOCK TABLES `inventory_levels` WRITE;
/*!40000 ALTER TABLE `inventory_levels` DISABLE KEYS */;
INSERT INTO `inventory_levels` VALUES (2,4,2,1,450,50,0,100,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(3,4,3,1,85,15,0,20,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(4,5,4,1,180,20,0,50,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(5,5,5,1,35,5,0,10,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(6,6,6,1,950,50,0,200,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(7,7,7,1,180,20,0,50,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(8,8,8,1,480,20,0,100,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(9,8,9,1,90,10,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(10,9,10,1,90,10,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(11,10,11,1,180,20,0,50,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(12,10,12,1,85,15,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(13,11,13,1,180,20,0,50,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(14,11,14,1,90,10,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(15,12,15,1,90,10,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(16,12,16,1,45,5,0,15,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(17,13,17,1,90,10,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(18,4,2,2,250,0,0,100,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(19,5,4,2,120,0,0,50,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(20,8,8,2,300,0,0,100,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(21,9,10,2,50,0,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(22,10,12,2,60,0,0,25,'IN_STOCK','ACTIVE','2026-05-05 06:58:15','2026-05-05 06:58:15'),(23,NULL,999,999,450,0,0,50,'IN_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 21:04:57'),(24,NULL,998,999,185,0,0,25,'IN_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 21:04:57'),(25,NULL,997,999,90,0,0,10,'IN_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 21:04:57'),(26,NULL,996,999,50,0,0,10,'LOW_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(27,NULL,999,998,100,0,0,50,'IN_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(28,NULL,998,998,10,0,0,25,'LOW_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(29,NULL,997,998,5,0,0,10,'LOW_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(30,NULL,996,998,3,0,0,10,'LOW_STOCK','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17');
/*!40000 ALTER TABLE `inventory_levels` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inventory_records`
--

DROP TABLE IF EXISTS `inventory_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inventory_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inventory_records`
--

LOCK TABLES `inventory_records` WRITE;
/*!40000 ALTER TABLE `inventory_records` DISABLE KEYS */;
INSERT INTO `inventory_records` VALUES (1,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Dhaka Central Warehouse\",\"code\":\"WH-DHK-01\",\"location\":\"Dhaka\",\"status\":\"ACTIVE\",\"lifecycleStatus\":\"ACTIVE\"}','warehouse'),(2,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Chattogram Regional Warehouse\",\"code\":\"WH-CTG-01\",\"location\":\"Chattogram\",\"status\":\"ACTIVE\",\"lifecycleStatus\":\"ACTIVE\"}','warehouse');
/*!40000 ALTER TABLE `inventory_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inventory_transactions`
--

DROP TABLE IF EXISTS `inventory_transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inventory_transactions` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `transaction_code` varchar(80) DEFAULT NULL,
  `product_id` bigint DEFAULT NULL,
  `product_variant_id` bigint DEFAULT NULL,
  `warehouse_id` bigint DEFAULT NULL,
  `transaction_type` varchar(40) NOT NULL,
  `reference_type` varchar(80) DEFAULT NULL,
  `reference_id` varchar(120) DEFAULT NULL,
  `quantity_change` int NOT NULL,
  `before_quantity` int NOT NULL,
  `after_quantity` int NOT NULL,
  `notes` varchar(500) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `transaction_code` (`transaction_code`),
  KEY `fk_inventory_transactions_product` (`product_id`),
  KEY `idx_inventory_transactions_warehouse_id` (`warehouse_id`),
  KEY `idx_inventory_transactions_product_variant_id` (`product_variant_id`),
  CONSTRAINT `fk_inventory_transactions_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  CONSTRAINT `fk_inventory_transactions_variant` FOREIGN KEY (`product_variant_id`) REFERENCES `product_variants` (`id`),
  CONSTRAINT `fk_inventory_transactions_warehouse` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inventory_transactions`
--

LOCK TABLES `inventory_transactions` WRITE;
/*!40000 ALTER TABLE `inventory_transactions` DISABLE KEYS */;
INSERT INTO `inventory_transactions` VALUES (2,'INV-TRANS-001',4,2,1,'RECEIPT','PURCHASE_ORDER','PO-2025-001',500,0,500,'Initial stock receipt from supplier','2026-05-05 06:58:15','2026-05-05 06:58:15'),(3,'INV-TRANS-002',4,2,1,'RESERVATION','SALES_ORDER','SO-2025-045',-50,500,450,'Stock reserved for customer orders','2026-05-05 06:58:15','2026-05-05 06:58:15'),(4,'INV-TRANS-003',5,4,1,'RECEIPT','PURCHASE_ORDER','PO-2025-002',200,0,200,'Initial stock receipt from supplier','2026-05-05 06:58:15','2026-05-05 06:58:15'),(5,'INV-TRANS-004',5,4,1,'RESERVATION','SALES_ORDER','SO-2025-046',-20,200,180,'Stock reserved for customer orders','2026-05-05 06:58:15','2026-05-05 06:58:15'),(6,'INV-TRANS-005',8,8,1,'RECEIPT','PURCHASE_ORDER','PO-2025-003',500,0,500,'Stock receipt from organic compost producer','2026-05-05 06:58:15','2026-05-05 06:58:15'),(7,'INV-TRANS-006',8,8,1,'RESERVATION','SALES_ORDER','SO-2025-047',-20,500,480,'Stock reserved for customer orders','2026-05-05 06:58:15','2026-05-05 06:58:15'),(8,'INV-TRANS-007',9,10,1,'RECEIPT','PURCHASE_ORDER','PO-2025-004',100,0,100,'Bulk urea fertilizer stock receipt','2026-05-05 06:58:15','2026-05-05 06:58:15'),(9,'INV-TRANS-008',9,10,1,'RESERVATION','SALES_ORDER','SO-2025-048',-10,100,90,'Stock reserved for bulk buyer','2026-05-05 06:58:15','2026-05-05 06:58:15'),(10,'INV-TRANS-009',4,2,2,'RECEIPT','STOCK_TRANSFER','ST-2025-001',250,0,250,'Stock transfer from Dhaka warehouse','2026-05-05 06:58:15','2026-05-05 06:58:15'),(11,'INV-TRANS-010',8,8,2,'RECEIPT','PURCHASE_ORDER','PO-2025-005',300,0,300,'Direct delivery from vermicompost supplier','2026-05-05 06:58:15','2026-05-05 06:58:15'),(12,'INV-TRANS-011',6,6,1,'RECEIPT','PURCHASE_ORDER','PO-2025-006',1000,0,1000,'Initial tomato seeds stock receipt','2026-05-05 06:58:15','2026-05-05 06:58:15'),(13,'INV-TRANS-012',6,6,1,'RESERVATION','SALES_ORDER','SO-2025-049',-50,1000,950,'Stock reserved for customer orders','2026-05-05 06:58:15','2026-05-05 06:58:15'),(14,'RESERVE-1778446096891',NULL,999,999,'RESERVE','ORDER','10',1,0,1,'Reserved 1 units for ORDER:10','2026-05-10 20:48:17','2026-05-10 20:48:17'),(15,'RELEASE-1778446109219',NULL,999,999,'RELEASE','ORDER','10',-1,1,0,'Released reservation 14','2026-05-10 20:48:29','2026-05-10 20:48:29'),(16,'RESERVE-1778447089739',NULL,997,999,'RESERVE','ORDER','12',10,0,10,'Reserved 10 units for ORDER:12','2026-05-10 21:04:50','2026-05-10 21:04:50'),(17,'RESERVE-1778447089768',NULL,998,999,'RESERVE','ORDER','12',15,0,15,'Reserved 15 units for ORDER:12','2026-05-10 21:04:50','2026-05-10 21:04:50'),(18,'RESERVE-1778447089780',NULL,999,999,'RESERVE','ORDER','12',50,0,50,'Reserved 50 units for ORDER:12','2026-05-10 21:04:50','2026-05-10 21:04:50'),(19,'DEDUCT-1778447097316',NULL,999,999,'DEDUCT','ORDER','12',-50,500,450,'Committed reservation 18 for ORDER:12','2026-05-10 21:04:57','2026-05-10 21:04:57'),(20,'DEDUCT-1778447097330',NULL,998,999,'DEDUCT','ORDER','12',-15,200,185,'Committed reservation 17 for ORDER:12','2026-05-10 21:04:57','2026-05-10 21:04:57'),(21,'DEDUCT-1778447097342',NULL,997,999,'DEDUCT','ORDER','12',-10,100,90,'Committed reservation 16 for ORDER:12','2026-05-10 21:04:57','2026-05-10 21:04:57');
/*!40000 ALTER TABLE `inventory_transactions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `invoice_items`
--

DROP TABLE IF EXISTS `invoice_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invoice_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `invoice_id` bigint NOT NULL,
  `product_id` bigint DEFAULT NULL,
  `variant_id` bigint DEFAULT NULL,
  `quantity` int NOT NULL,
  `unit_price` decimal(15,2) DEFAULT NULL,
  `tax_amount` decimal(15,2) DEFAULT NULL,
  `discount_amount` decimal(15,2) DEFAULT NULL,
  `line_total` decimal(15,2) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_invoice_items_invoice_id` (`invoice_id`),
  KEY `idx_invoice_items_product_id` (`product_id`),
  KEY `idx_invoice_items_variant_id` (`variant_id`),
  CONSTRAINT `fk_invoice_items_invoice` FOREIGN KEY (`invoice_id`) REFERENCES `invoices` (`id`),
  CONSTRAINT `fk_invoice_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  CONSTRAINT `fk_invoice_items_variant` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invoice_items`
--

LOCK TABLES `invoice_items` WRITE;
/*!40000 ALTER TABLE `invoice_items` DISABLE KEYS */;
INSERT INTO `invoice_items` VALUES (2,3,4,3,100,545.00,0.00,5000.00,54500.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(3,3,5,4,50,345.00,0.00,1725.00,17225.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(4,4,9,10,200,635.00,0.00,12700.00,127000.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(5,4,8,9,80,535.00,0.00,4280.00,42800.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(6,4,11,14,25,635.00,0.00,1587.50,15875.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(7,5,10,11,100,435.00,0.00,4350.00,43500.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(8,5,11,13,75,335.00,0.00,2512.50,25125.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(9,5,12,15,50,265.00,0.00,1325.00,13250.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(10,6,10,12,40,835.00,0.00,3340.00,33400.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(11,6,12,16,30,505.00,0.00,1515.00,15150.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(12,7,1,999,50,150.00,NULL,NULL,7500.00,'2026-05-11 03:04:57','2026-05-11 03:04:57'),(13,7,1,998,15,700.00,NULL,NULL,10500.00,'2026-05-11 03:04:57','2026-05-11 03:04:57'),(14,7,1,997,10,1300.00,NULL,NULL,13000.00,'2026-05-11 03:04:57','2026-05-11 03:04:57');
/*!40000 ALTER TABLE `invoice_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `invoice_records`
--

DROP TABLE IF EXISTS `invoice_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invoice_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invoice_records`
--

LOCK TABLES `invoice_records` WRITE;
/*!40000 ALTER TABLE `invoice_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `invoice_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `invoices`
--

DROP TABLE IF EXISTS `invoices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invoices` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `invoice_code` varchar(80) NOT NULL,
  `order_id` bigint DEFAULT NULL,
  `company_id` bigint DEFAULT NULL,
  `lifecycle_status` varchar(40) NOT NULL DEFAULT 'DRAFT',
  `financial_status` varchar(40) NOT NULL DEFAULT 'UNPAID',
  `invoice_date` date DEFAULT NULL,
  `due_date` date DEFAULT NULL,
  `subtotal` decimal(15,2) DEFAULT NULL,
  `tax_total` decimal(15,2) DEFAULT NULL,
  `discount_total` decimal(15,2) DEFAULT NULL,
  `grand_total` decimal(15,2) DEFAULT NULL,
  `paid_total` decimal(15,2) DEFAULT NULL,
  `due_total` decimal(15,2) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_invoices_code` (`invoice_code`),
  KEY `idx_invoices_order_id` (`order_id`),
  KEY `idx_invoices_company_id` (`company_id`),
  CONSTRAINT `fk_invoices_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_invoices_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invoices`
--

LOCK TABLES `invoices` WRITE;
/*!40000 ALTER TABLE `invoices` DISABLE KEYS */;
INSERT INTO `invoices` VALUES (3,'INV-GDAL-2025-001',5,1,'PUBLISHED','PAID','2026-05-05','2026-06-04',71725.00,0.00,6725.00,71725.00,71725.00,0.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(4,'INV-NFT-2025-001',6,2,'PUBLISHED','PARTIALLY_PAID','2026-04-30','2026-05-30',185675.00,0.00,18567.50,185675.00,100000.00,85675.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(5,'INV-GDAL-2025-003',8,1,'PUBLISHED','PAID','2026-04-25','2026-05-25',81875.00,0.00,8187.50,81875.00,81875.00,0.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(6,'INV-GDAL-2025-002',7,1,'DRAFT','UNPAID','2026-05-03','2026-06-02',48550.00,0.00,4855.00,48550.00,0.00,48550.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(7,'INV-1778447097347',12,1,'DRAFT','UNPAID','2026-05-11','2026-06-10',31000.00,0.00,0.00,31000.00,0.00,31000.00,'2026-05-11 03:04:57','2026-05-11 03:04:57'),(8,'INV-1780814844183-453',14,1,'DRAFT','UNPAID','2026-06-07','2026-07-07',2000.00,300.00,0.00,2300.00,0.00,2300.00,'2026-06-07 12:47:24','2026-06-07 12:47:24'),(9,'INV-1780817730330-047',16,1,'DRAFT','UNPAID','2026-06-07','2026-07-07',2000.00,300.00,0.00,2300.00,0.00,2300.00,'2026-06-07 13:35:30','2026-06-07 13:35:30'),(10,'INV-1780829851843-680',19,1,'DRAFT','UNPAID','2026-06-07','2026-07-07',3850.00,578.00,0.00,4428.00,0.00,4428.00,'2026-06-07 16:57:32','2026-06-07 16:57:32'),(11,'INV-1782540849722-313',20,1,'DRAFT','UNPAID','2026-06-27','2026-07-27',450.00,68.00,0.00,518.00,0.00,518.00,'2026-06-27 12:14:10','2026-06-27 12:14:10'),(12,'INV-1782671954134-316',21,1,'DRAFT','UNPAID','2026-06-29','2026-07-29',1800.00,270.00,0.00,2070.00,0.00,2070.00,'2026-06-29 00:39:14','2026-06-29 00:39:14'),(13,'INV-1782719423027-621',22,1,'DRAFT','UNPAID','2026-06-29','2026-07-29',1350.00,203.00,0.00,1553.00,0.00,1553.00,'2026-06-29 13:50:23','2026-06-29 13:50:23');
/*!40000 ALTER TABLE `invoices` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `action_link` varchar(500) DEFAULT NULL,
  `category` varchar(80) DEFAULT NULL,
  `expires_at` datetime(6) DEFAULT NULL,
  `is_read` bit(1) NOT NULL,
  `message` text NOT NULL,
  `read_at` datetime(6) DEFAULT NULL,
  `reference_id` bigint DEFAULT NULL,
  `reference_type` varchar(40) DEFAULT NULL,
  `title` varchar(180) NOT NULL,
  `type` varchar(40) DEFAULT NULL,
  `user_id` bigint NOT NULL,
  `user_type` varchar(40) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `order_id` bigint NOT NULL,
  `product_id` bigint DEFAULT NULL,
  `variant_id` bigint DEFAULT NULL,
  `quantity` int NOT NULL,
  `unit_price` decimal(15,2) DEFAULT NULL,
  `discount_amount` decimal(15,2) DEFAULT NULL,
  `tax_amount` decimal(15,2) DEFAULT NULL,
  `line_total` decimal(15,2) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_order_items_order_id` (`order_id`),
  KEY `idx_order_items_product_id` (`product_id`),
  KEY `idx_order_items_variant_id` (`variant_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  CONSTRAINT `fk_order_items_variant` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (2,5,4,3,100,545.00,5000.00,0.00,54500.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(3,5,5,4,50,345.00,1725.00,0.00,17225.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(4,6,9,10,200,635.00,12700.00,0.00,127000.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(5,6,8,9,80,535.00,4280.00,0.00,42800.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(6,6,11,14,25,635.00,1587.50,0.00,15875.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(7,7,10,12,40,835.00,3340.00,0.00,33400.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(8,7,12,16,30,505.00,1515.00,0.00,15150.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(9,8,10,11,100,435.00,4350.00,0.00,43500.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(10,8,11,13,75,335.00,2512.50,0.00,25125.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(11,8,12,15,50,265.00,1325.00,0.00,13250.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(12,9,6,6,20,250.00,250.00,0.00,5000.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(13,9,7,7,30,80.00,120.00,0.00,2400.00,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(14,10,1,999,1,150.00,NULL,NULL,150.00,'2026-05-11 02:48:17','2026-05-11 02:48:17'),(18,12,1,997,10,1300.00,NULL,NULL,13000.00,'2026-05-11 03:04:50','2026-05-11 03:04:50'),(19,12,1,998,15,700.00,NULL,NULL,10500.00,'2026-05-11 03:04:50','2026-05-11 03:04:50'),(20,12,1,999,50,150.00,NULL,NULL,7500.00,'2026-05-11 03:04:50','2026-05-11 03:04:50');
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_records`
--

DROP TABLE IF EXISTS `order_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_records`
--

LOCK TABLES `order_records` WRITE;
/*!40000 ALTER TABLE `order_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `order_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_status_history`
--

DROP TABLE IF EXISTS `order_status_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_status_history` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `changed_at` datetime(6) NOT NULL,
  `changed_by` varchar(160) DEFAULT NULL,
  `ip_address` varchar(80) DEFAULT NULL,
  `new_status` varchar(40) NOT NULL,
  `old_status` varchar(40) DEFAULT NULL,
  `remarks` varchar(500) DEFAULT NULL,
  `status_type` varchar(40) NOT NULL,
  `user_agent` varchar(500) DEFAULT NULL,
  `order_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKnmcbg3mmbt8wfva97ra40nmp3` (`order_id`),
  CONSTRAINT `FKnmcbg3mmbt8wfva97ra40nmp3` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_status_history`
--

LOCK TABLES `order_status_history` WRITE;
/*!40000 ALTER TABLE `order_status_history` DISABLE KEYS */;
/*!40000 ALTER TABLE `order_status_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `order_code` varchar(80) NOT NULL,
  `company_id` bigint DEFAULT NULL,
  `quotation_id` bigint DEFAULT NULL,
  `approval_status` varchar(40) NOT NULL DEFAULT 'PENDING',
  `lifecycle_status` varchar(40) NOT NULL DEFAULT 'DRAFT',
  `financial_status` varchar(40) NOT NULL DEFAULT 'UNPAID',
  `shipment_status` varchar(40) NOT NULL DEFAULT 'PENDING',
  `order_date` date DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `discount_total` decimal(15,2) DEFAULT NULL,
  `grand_total` decimal(15,2) DEFAULT NULL,
  `notes` varchar(1000) DEFAULT NULL,
  `subtotal` decimal(15,2) DEFAULT NULL,
  `tax_total` decimal(15,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_orders_code` (`order_code`),
  KEY `idx_orders_company_id` (`company_id`),
  KEY `idx_orders_quotation_id` (`quotation_id`),
  CONSTRAINT `fk_orders_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_orders_quotation` FOREIGN KEY (`quotation_id`) REFERENCES `quotations` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (5,'ORD-GDAL-2025-001',1,3,'APPROVED','CONFIRMED','PAID','PROCESSING','2026-05-05','2026-05-05 13:12:38','2026-05-05 13:12:38',NULL,NULL,NULL,NULL,NULL),(6,'ORD-NFT-2025-001',2,4,'APPROVED','CONFIRMED','PARTIALLY_PAID','PENDING','2026-04-30','2026-05-05 13:12:38','2026-05-05 13:12:38',NULL,NULL,NULL,NULL,NULL),(7,'ORD-GDAL-2025-002',1,5,'APPROVED','PROCESSING','UNPAID','PENDING','2026-05-03','2026-05-05 13:12:38','2026-05-05 13:12:38',NULL,NULL,NULL,NULL,NULL),(8,'ORD-GDAL-2025-003',1,7,'APPROVED','SHIPPED','PAID','IN_TRANSIT','2026-04-25','2026-05-05 13:12:38','2026-05-05 13:12:38',NULL,NULL,NULL,NULL,NULL),(9,'ORD-NFT-2025-002',2,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-05-05','2026-05-05 13:12:38','2026-05-05 13:12:38',NULL,NULL,NULL,NULL,NULL),(10,'ORD-1778446096783',1,NULL,'PENDING','CANCELLED','UNPAID','PENDING','2026-05-11','2026-05-11 02:48:17','2026-05-11 02:48:29',0.00,150.00,'Test order - Scenario 1',150.00,0.00),(12,'ORD-1778447089672',1,NULL,'APPROVED','CONFIRMED','UNPAID','PENDING','2026-05-11','2026-05-11 03:04:50','2026-05-11 03:04:57',0.00,31000.00,'Phase 3 test order',31000.00,0.00),(13,'ORD-1778531650589',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-05-11','2026-05-12 02:34:11','2026-05-12 02:34:11',0.00,2300.00,'Customer: akib, 01788776655\nEmail: akib@gmail.com\nShipping: Arambugh, Motijheel, DHAKA, 1000\nMethod: SAME_DAY\nPayment: CASH_ON_DELIVERY\nNotes: Ensure product safety',2000.00,300.00),(14,'ORD-1780748018984',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-06','2026-06-06 18:13:39','2026-06-06 18:13:39',0.00,2300.00,'Customer: Akigshgdsgdjhgag, 01789795536\nEmail: akib@gmail.com\nShipping: wkjdhiuahd, DHAKA, 1000\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\n',2000.00,300.00),(15,'ORD-1780817606697',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-07','2026-06-07 13:33:27','2026-06-07 13:33:27',0.00,2300.00,'Customer: Md AKib Uddin, 01788776655\nEmail: nakib@gmail.com\nShipping: Motijheel, Arambugh, DHAKA, 1000\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\nNotes: Ensure Quality',2000.00,300.00),(16,'ORD-1780817710370',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-07','2026-06-07 13:35:10','2026-06-07 13:35:10',0.00,2300.00,'Customer: Md Nakib, 01766554433\nEmail: nakib@gmail.com\nShipping: Arambugh, Motijheel, DHAKA, 1000\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\n',2000.00,300.00),(17,'ORD-1780820346205',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-07','2026-06-07 14:19:06','2026-06-07 14:19:06',0.00,2300.00,'Customer: Buyer Company Staff, 01710000004\nEmail: nabila@greenfield.local\nShipping: House 24, Road 12, Banani, Dhaka, DHAKA, 1213\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\nNotes: Please call before delivery and leave the parcel at the reception if I am unavailable.',2000.00,300.00),(18,'ORD-1780820742066',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-07','2026-06-07 14:25:42','2026-06-07 14:25:42',0.00,288.00,'Customer: Buyer Company Staff, 01710000004\nEmail: nabila@greenfield.local\nShipping: House 24, Road 12, Banani, Dhaka, DHAKA, 1213\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\nNotes: Please call before delivery and leave the parcel at the reception if I am unavailable.',250.00,38.00),(19,'ORD-1780829841026',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-07','2026-06-07 16:57:21','2026-06-07 16:57:21',0.00,4428.00,'Customer: Buyer Company Staffff, 01710000004\nEmail: nabila@greenfield.local\nShipping: House 24, Road 12, Banani, Dhaka, DHAKA, 1213\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\nNotes: Please call before delivery and leave the parcel at the reception if I am unavailable.',3850.00,578.00),(20,'ORD-1782540750157',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-27','2026-06-27 12:12:30','2026-06-27 12:12:30',0.00,518.00,'Customer: Buyer, 01710022004\nEmail: nabila@greenfield.local\nShipping: House 24, Road 12, Banani, Dhaka, DHAKA, 1213\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\nNotes: Please call before delivery and leave the parcel at the reception if I am unavailable.',450.00,68.00),(21,'ORD-1782671936439',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-28','2026-06-29 00:38:57','2026-06-29 00:38:57',0.00,2070.00,'Customer: Md. Akib Uddin , 01710000004\nEmail: nabila@greenfield.local\nShipping: House 24, Road 12, Banani, Dhaka, DHAKA, 1213\nMethod: EXPRESS\nPayment: CASH_ON_DELIVERY\nNotes: Please call before delivery and leave the parcel at the reception if I am unavailable.',1800.00,270.00),(22,'ORD-1782719407956',1,NULL,'PENDING','DRAFT','UNPAID','PENDING','2026-06-29','2026-06-29 13:50:08','2026-06-29 13:50:08',0.00,1553.00,'Customer: Ma akib uddin , 01710000004\nEmail: nabila@greenfield.local\nShipping: House 24, Road 12, Banani, Dhaka, DHAKA, 1213\nMethod: STANDARD\nPayment: CASH_ON_DELIVERY\nNotes: Please call before delivery and leave the parcel at the reception if I am unavailable.',1350.00,203.00);
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment_allocations`
--

DROP TABLE IF EXISTS `payment_allocations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment_allocations` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `allocation_code` varchar(80) NOT NULL,
  `payment_id` bigint DEFAULT NULL,
  `invoice_id` bigint DEFAULT NULL,
  `company_id` bigint DEFAULT NULL,
  `allocated_amount` decimal(15,2) NOT NULL,
  `allocation_date` date DEFAULT NULL,
  `allocation_status` varchar(40) NOT NULL DEFAULT 'DRAFT',
  `remarks` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_payment_allocations_code` (`allocation_code`),
  KEY `idx_payment_allocations_payment_id` (`payment_id`),
  KEY `idx_payment_allocations_invoice_id` (`invoice_id`),
  KEY `idx_payment_allocations_company_id` (`company_id`),
  CONSTRAINT `fk_payment_allocations_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_payment_allocations_invoice` FOREIGN KEY (`invoice_id`) REFERENCES `invoices` (`id`),
  CONSTRAINT `fk_payment_allocations_payment` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment_allocations`
--

LOCK TABLES `payment_allocations` WRITE;
/*!40000 ALTER TABLE `payment_allocations` DISABLE KEYS */;
INSERT INTO `payment_allocations` VALUES (2,'ALLOC-PAY-GDAL-001-001',2,3,1,71725.00,'2026-05-05','COMPLETED','Full payment allocated to invoice INV-GDAL-2025-001','2026-05-05 13:32:10','2026-05-05 13:32:10'),(3,'ALLOC-PAY-NFT-001-001',3,4,2,100000.00,'2026-05-02','COMPLETED','Partial payment allocation. Remaining ₹85,675 to be paid.','2026-05-02 00:00:00','2026-05-02 00:00:00'),(4,'ALLOC-PAY-NFT-002-001',4,4,2,85675.00,NULL,'DRAFT','Draft allocation for remaining balance. Await cheque clearance.','2026-05-05 13:32:10','2026-05-05 13:32:10'),(5,'ALLOC-PAY-GDAL-003-001',5,5,1,81875.00,'2026-04-27','COMPLETED','Full payment allocated to bio-pesticide order invoice','2026-04-27 00:00:00','2026-04-27 00:00:00'),(6,'ALLOC-PAY-GDAL-002-001',6,6,1,48550.00,NULL,'DRAFT','Draft allocation pending invoice approval and payment confirmation','2026-05-05 13:32:10','2026-05-05 13:32:10'),(7,'ALLOC-PAY-GDAL-004-001',7,NULL,1,50000.00,'2026-05-04','PENDING','Advance payment held in customer account. To be allocated against future invoices.','2026-05-04 00:00:00','2026-05-04 00:00:00');
/*!40000 ALTER TABLE `payment_allocations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment_methods`
--

DROP TABLE IF EXISTS `payment_methods`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment_methods` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `method_code` varchar(80) NOT NULL,
  `name` varchar(120) NOT NULL,
  `description` varchar(300) DEFAULT NULL,
  `status` varchar(40) NOT NULL DEFAULT 'ACTIVE',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_payment_methods_code` (`method_code`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment_methods`
--

LOCK TABLES `payment_methods` WRITE;
/*!40000 ALTER TABLE `payment_methods` DISABLE KEYS */;
INSERT INTO `payment_methods` VALUES (1,'bank_transfer','Bank Transfer','Bank transfer settlement','ACTIVE','2026-05-02 02:47:13','2026-05-02 02:47:13'),(2,'mobile_banking','Mobile Banking','Mobile financial service settlement','ACTIVE','2026-05-02 02:47:13','2026-05-02 02:47:13'),(3,'cheque','Cheque','Cheque payment settlement','ACTIVE','2026-05-02 02:47:13','2026-05-02 02:47:13'),(4,'credit_terms','Credit Terms','Credit terms settlement','ACTIVE','2026-05-02 02:47:13','2026-05-02 02:47:13');
/*!40000 ALTER TABLE `payment_methods` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment_records`
--

DROP TABLE IF EXISTS `payment_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment_records`
--

LOCK TABLES `payment_records` WRITE;
/*!40000 ALTER TABLE `payment_records` DISABLE KEYS */;
INSERT INTO `payment_records` VALUES (1,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Bank Transfer\",\"code\":\"BANK_TRANSFER\",\"status\":\"ACTIVE\"}','paymentMethod'),(2,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Mobile Financial Service\",\"code\":\"MFS\",\"status\":\"ACTIVE\"}','paymentMethod');
/*!40000 ALTER TABLE `payment_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `payment_code` varchar(80) NOT NULL,
  `invoice_id` bigint DEFAULT NULL,
  `company_id` bigint DEFAULT NULL,
  `vendor_id` bigint DEFAULT NULL,
  `payment_method_id` bigint DEFAULT NULL,
  `amount` decimal(15,2) NOT NULL,
  `payment_date` date DEFAULT NULL,
  `reference_number` varchar(160) DEFAULT NULL,
  `verification_status` varchar(40) NOT NULL DEFAULT 'PENDING',
  `status` varchar(40) NOT NULL DEFAULT 'UNPAID',
  `notes` varchar(500) DEFAULT NULL,
  `verified_by` varchar(160) DEFAULT NULL,
  `verified_at` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_payments_code` (`payment_code`),
  KEY `idx_payments_invoice_id` (`invoice_id`),
  KEY `idx_payments_company_id` (`company_id`),
  KEY `idx_payments_vendor_id` (`vendor_id`),
  KEY `idx_payments_payment_method_id` (`payment_method_id`),
  CONSTRAINT `fk_payments_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_payments_invoice` FOREIGN KEY (`invoice_id`) REFERENCES `invoices` (`id`),
  CONSTRAINT `fk_payments_method` FOREIGN KEY (`payment_method_id`) REFERENCES `payment_methods` (`id`),
  CONSTRAINT `fk_payments_vendor` FOREIGN KEY (`vendor_id`) REFERENCES `vendors` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES (2,'PAY-GDAL-2025-001',3,1,1,1,71725.00,'2026-05-05','TXN-2025-BT-GDAL-84732','VERIFIED','COMPLETED','Full payment via bank transfer for rice and maize seeds order','Finance Manager','2026-05-05 13:32:10','2026-05-05 13:32:10','2026-05-05 13:32:10'),(3,'PAY-NFT-2025-001',4,2,1,2,100000.00,'2026-05-02','BKASH-TXN-2025-NFT-99123','VERIFIED','COMPLETED','Partial payment via bKash for fertilizer bulk order. Balance payment pending.','Finance Team','2026-05-02 00:00:00','2026-05-02 00:00:00','2026-05-02 00:00:00'),(4,'PAY-NFT-2025-002',4,2,1,3,85675.00,NULL,NULL,'PENDING','UNPAID','Remaining balance payment via cheque. Cheque to be collected.',NULL,NULL,'2026-05-05 13:32:10','2026-05-05 13:32:10'),(5,'PAY-GDAL-2025-003',5,1,1,4,81875.00,'2026-04-27','CR-TERM-2025-GDAL-45678','VERIFIED','COMPLETED','Payment via 30-day credit terms. Payment received within terms.','Accounts Manager','2026-04-27 00:00:00','2026-04-25 00:00:00','2026-04-25 00:00:00'),(6,'PAY-GDAL-2025-002',6,1,1,1,48550.00,NULL,NULL,'PENDING','UNPAID','Awaiting bank transfer from customer. Invoice pending approval.',NULL,NULL,'2026-05-05 13:32:10','2026-05-05 13:32:10'),(7,'PAY-GDAL-2025-004',NULL,1,1,2,50000.00,'2026-05-04','BKASH-ADV-2025-GDAL-11234','VERIFIED','COMPLETED','Advance payment for future agricultural inputs order. To be adjusted against upcoming invoices.','Finance Manager','2026-05-04 00:00:00','2026-05-04 00:00:00','2026-05-04 00:00:00');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permissions`
--

DROP TABLE IF EXISTS `permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `permissions` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `code` varchar(80) NOT NULL,
  `name` varchar(120) NOT NULL,
  `module_name` varchar(80) NOT NULL,
  `description` varchar(300) DEFAULT NULL,
  `status` varchar(40) NOT NULL DEFAULT 'ACTIVE',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_permissions_code` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permissions`
--

LOCK TABLES `permissions` WRITE;
/*!40000 ALTER TABLE `permissions` DISABLE KEYS */;
INSERT INTO `permissions` VALUES (1,'IAM_ACCESS','IAM Access','IAM','Access identity and access management module','ACTIVE','2026-05-04 14:36:10','2026-05-04 14:36:10'),(2,'COMPANY_ACCESS','Company Access','COMPANY','Access company management module','ACTIVE','2026-05-04 14:36:10','2026-05-04 14:36:10'),(3,'VENDOR_ACCESS','Vendor Access','VENDOR','Access vendor management module','ACTIVE','2026-05-04 14:36:10','2026-05-04 14:36:10'),(7,'CATALOG_ACCESS','Catalog Access','CATALOG','Access catalog management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(8,'PRODUCT_ACCESS','Product Access','PRODUCT','Access product management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(9,'INVENTORY_ACCESS','Inventory Access','INVENTORY','Access inventory management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(10,'CART_ACCESS','Cart Access','CART','Access cart management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(11,'QUOTATION_ACCESS','Quotation Access','QUOTATION','Access quotation management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(12,'ORDER_ACCESS','Order Access','ORDER','Access order management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(13,'INVOICE_ACCESS','Invoice Access','INVOICE','Access invoice management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(14,'PAYMENT_ACCESS','Payment Access','PAYMENT','Access payment management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(15,'SHIPMENT_ACCESS','Shipment Access','SHIPMENT','Access shipment management module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33'),(16,'WORKFLOW_ACCESS','Workflow Access','WORKFLOW','Access workflow approval module','ACTIVE','2026-05-04 16:00:33','2026-05-04 16:00:33');
/*!40000 ALTER TABLE `permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_attribute_values`
--

DROP TABLE IF EXISTS `product_attribute_values`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_attribute_values` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `attribute_value_code` varchar(80) NOT NULL,
  `attribute_id` bigint DEFAULT NULL,
  `value` varchar(160) NOT NULL,
  `sort_order` int DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `attribute_value_code` (`attribute_value_code`),
  KEY `idx_product_attribute_values_attribute_id` (`attribute_id`),
  CONSTRAINT `fk_product_attribute_values_attribute` FOREIGN KEY (`attribute_id`) REFERENCES `product_attributes` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_attribute_values`
--

LOCK TABLES `product_attribute_values` WRITE;
/*!40000 ALTER TABLE `product_attribute_values` DISABLE KEYS */;
INSERT INTO `product_attribute_values` VALUES (1,'ATTRVAL-PACK-1KG',1,'1 kg',1,'ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(2,'ATTRVAL-PACK-5KG',1,'5 kg',2,'ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(3,'ATTRVAL-PACK-10KG',1,'10 kg',3,'ACTIVE','2026-05-03 10:43:20','2026-05-06 10:05:28'),(4,'ATTRVAL-HV-SEED',3,'Hybrid Seed',1,'ACTIVE','2026-05-06 10:09:36','2026-05-06 10:09:36'),(5,'ATTR-SEED-LOCAL',3,'Local Seed',2,'ACTIVE','2026-05-06 10:12:51','2026-05-06 10:12:51'),(6,'ATTRVAl-CROP-RICE',2,'Rice',1,'ACTIVE','2026-05-06 11:33:53','2026-05-06 11:33:53'),(7,'ATTRVAL-CROP-PULSE',2,'Pulse',2,'ACTIVE','2026-05-06 11:35:48','2026-05-06 11:35:48');
/*!40000 ALTER TABLE `product_attribute_values` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_attributes`
--

DROP TABLE IF EXISTS `product_attributes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_attributes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `attribute_code` varchar(80) NOT NULL,
  `name` varchar(120) NOT NULL,
  `input_type` varchar(40) NOT NULL,
  `description` varchar(500) DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `attribute_code` (`attribute_code`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_attributes`
--

LOCK TABLES `product_attributes` WRITE;
/*!40000 ALTER TABLE `product_attributes` DISABLE KEYS */;
INSERT INTO `product_attributes` VALUES (1,'ATTR-PACK-SIZE','Pack Size','SELECT','Pack size selector','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(2,'ATTR-CROP-TYPE','Crop Type','TEXT','Target crop type','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(3,'ATTR-SEED-TYPE','Seed Type','TEXT','','ACTIVE','2026-05-06 10:04:44','2026-05-06 10:04:44');
/*!40000 ALTER TABLE `product_attributes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_media`
--

DROP TABLE IF EXISTS `product_media`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_media` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `product_id` bigint DEFAULT NULL,
  `variant_id` bigint DEFAULT NULL,
  `media_type` varchar(40) NOT NULL,
  `file_url` varchar(500) NOT NULL,
  `is_primary` bit(1) DEFAULT NULL,
  `sort_order` int DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_product_media_variant` (`variant_id`),
  KEY `idx_product_media_product_id` (`product_id`),
  CONSTRAINT `fk_product_media_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  CONSTRAINT `fk_product_media_variant` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_media`
--

LOCK TABLES `product_media` WRITE;
/*!40000 ALTER TABLE `product_media` DISABLE KEYS */;
INSERT INTO `product_media` VALUES (1,1,NULL,'IMAGE','https://example.com/product.jpg',_binary '\0',1,'ACTIVE','2026-05-01 17:19:24','2026-05-01 17:19:24'),(2,13,NULL,'IMAGE','/uploads/product-13-7fb2b08b.jpg',_binary '\0',0,'ACTIVE','2026-05-08 18:25:34','2026-05-08 18:25:34'),(3,12,NULL,'IMAGE','/uploads/product-12-fdc0a7a5.jpeg',_binary '\0',0,'ACTIVE','2026-05-10 13:52:05','2026-05-10 13:52:05'),(4,14,NULL,'IMAGE','/uploads/product-14-d656e9c5.jpg',_binary '\0',0,'ACTIVE','2026-05-11 13:15:52','2026-05-11 13:15:52'),(5,11,NULL,'IMAGE','/uploads/product-11-fe22be9a.jpg',_binary '\0',0,'ACTIVE','2026-06-07 07:11:25','2026-06-07 07:11:25'),(6,10,NULL,'IMAGE','/uploads/product-10-b42f8f01.jpg',_binary '\0',0,'ACTIVE','2026-06-07 07:15:22','2026-06-07 07:15:22'),(7,9,NULL,'IMAGE','/uploads/product-9-3fc631fe.jpg',_binary '\0',0,'ACTIVE','2026-06-07 07:17:16','2026-06-07 07:17:16'),(8,8,NULL,'IMAGE','/uploads/product-8-50453660.jpg',_binary '\0',0,'ACTIVE','2026-06-07 07:19:13','2026-06-07 07:19:13'),(9,7,NULL,'IMAGE','/uploads/product-7-3298db11.jpg',_binary '\0',0,'ACTIVE','2026-06-07 07:22:01','2026-06-07 07:22:01'),(10,6,NULL,'IMAGE','/uploads/product-6-b1881335.jpg',_binary '\0',0,'ACTIVE','2026-06-07 07:22:51','2026-06-07 07:22:51'),(11,15,NULL,'IMAGE','/uploads/product-15-4fdd1135.jpg',_binary '\0',0,'ACTIVE','2026-06-20 16:27:23','2026-06-20 16:27:23'),(12,16,NULL,'IMAGE','assets/image/paddy-seed.jpg',_binary '',1,'ACTIVE','2026-07-02 06:04:06','2026-07-02 06:04:06'),(13,16,NULL,'IMAGE','assets/image/paddy-seed.jpg',_binary '',1,'ACTIVE','2026-07-02 06:04:45','2026-07-02 06:04:45'),(14,10,NULL,'IMAGE','assets/image/product-10-b42f8f01.jpg',_binary '',1,'ACTIVE','2026-07-02 06:41:25','2026-07-02 06:41:25'),(15,14,NULL,'IMAGE','assets/image/product-14-d656e9c5.jpg',_binary '',1,'ACTIVE','2026-07-02 06:43:18','2026-07-02 06:43:18'),(16,15,NULL,'IMAGE','assets/image/product-15-4fdd1135.jpg',_binary '',1,'ACTIVE','2026-07-02 06:52:38','2026-07-02 06:52:38'),(17,8,NULL,'IMAGE','assets/image/product-8-50453660.jpg',_binary '',1,'ACTIVE','2026-07-02 06:54:25','2026-07-02 06:54:25'),(18,11,NULL,'IMAGE','assets/image/product-11-fe22be9a.jpg',_binary '',1,'ACTIVE','2026-07-02 06:55:02','2026-07-02 06:55:02'),(19,9,NULL,'IMAGE','assets/image/product-1-c8e0ea5d.jpg',_binary '',1,'ACTIVE','2026-07-02 06:55:46','2026-07-02 06:55:46'),(20,12,NULL,'IMAGE','assets/image/product-12-fdc0a7a5.jpeg',_binary '',1,'ACTIVE','2026-07-02 06:56:36','2026-07-02 06:56:36'),(21,7,NULL,'IMAGE','assets/image/product-7-3298db11.jpg',_binary '',1,'ACTIVE','2026-07-02 06:57:27','2026-07-02 06:57:27'),(22,6,NULL,'IMAGE','assets/image/product-6-b1881335.jpg',_binary '',1,'ACTIVE','2026-07-02 06:57:56','2026-07-02 06:57:56'),(23,13,NULL,'IMAGE','assets/image/Vegetable-Seed-Collection.jpg',_binary '',1,'ACTIVE','2026-07-02 07:02:41','2026-07-02 07:02:41'),(24,16,NULL,'IMAGE','/uploads/product-16-3ef32c50.png',_binary '\0',0,'ACTIVE','2026-07-07 15:58:26','2026-07-07 15:58:26');
/*!40000 ALTER TABLE `product_media` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_records`
--

DROP TABLE IF EXISTS `product_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_records`
--

LOCK TABLES `product_records` WRITE;
/*!40000 ALTER TABLE `product_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `product_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_variant_attributes`
--

DROP TABLE IF EXISTS `product_variant_attributes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_variant_attributes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `product_variant_id` bigint DEFAULT NULL,
  `attribute_id` bigint DEFAULT NULL,
  `attribute_value_id` bigint DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_product_variant_attributes_attribute` (`attribute_id`),
  KEY `fk_product_variant_attributes_value` (`attribute_value_id`),
  KEY `idx_product_variant_attributes_variant_id` (`product_variant_id`),
  CONSTRAINT `fk_product_variant_attributes_attribute` FOREIGN KEY (`attribute_id`) REFERENCES `product_attributes` (`id`),
  CONSTRAINT `fk_product_variant_attributes_value` FOREIGN KEY (`attribute_value_id`) REFERENCES `product_attribute_values` (`id`),
  CONSTRAINT `fk_product_variant_attributes_variant` FOREIGN KEY (`product_variant_id`) REFERENCES `product_variants` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_variant_attributes`
--

LOCK TABLES `product_variant_attributes` WRITE;
/*!40000 ALTER TABLE `product_variant_attributes` DISABLE KEYS */;
INSERT INTO `product_variant_attributes` VALUES (1,1,1,1,'2026-05-01 17:19:24','2026-05-01 17:19:24'),(2,1,1,2,'2026-05-03 11:50:39','2026-05-03 11:50:39'),(3,1,2,3,'2026-05-06 08:43:57','2026-05-06 08:43:57'),(4,1,2,6,'2026-05-06 11:36:56','2026-05-06 11:36:56'),(5,1,3,4,'2026-05-06 11:37:12','2026-05-06 11:37:12'),(6,1,2,2,'2026-05-11 18:21:36','2026-05-11 18:21:36'),(7,1000,3,2,'2026-05-11 18:35:35','2026-05-11 18:35:35');
/*!40000 ALTER TABLE `product_variant_attributes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_variants`
--

DROP TABLE IF EXISTS `product_variants`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_variants` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `variant_code` varchar(80) NOT NULL,
  `product_id` bigint DEFAULT NULL,
  `variant_name` varchar(180) DEFAULT NULL,
  `sku` varchar(120) DEFAULT NULL,
  `barcode` varchar(120) DEFAULT NULL,
  `unit_price` decimal(38,2) DEFAULT NULL,
  `compare_price` decimal(38,2) DEFAULT NULL,
  `cost_price` decimal(38,2) DEFAULT NULL,
  `weight` decimal(38,2) DEFAULT NULL,
  `pack_size` varchar(80) DEFAULT NULL,
  `min_order_quantity` decimal(38,2) DEFAULT NULL,
  `stock_quantity` decimal(38,2) DEFAULT NULL,
  `approval_status` varchar(40) NOT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `variant_code` (`variant_code`),
  KEY `idx_product_variants_product_id` (`product_id`),
  CONSTRAINT `fk_product_variants_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=1004 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_variants`
--

LOCK TABLES `product_variants` WRITE;
/*!40000 ALTER TABLE `product_variants` DISABLE KEYS */;
INSERT INTO `product_variants` VALUES (1,'VAR-001',1,'Smoke Test Product','RICE-25KG-A','1234567890123',4500.00,NULL,3900.00,NULL,NULL,NULL,120.00,'APPROVED','ACTIVE','2026-05-01 17:19:24','2026-05-06 08:45:29'),(2,'VAR-HYB-RICE-001-1KG',4,'Hybrid Rice Seeds 1kg','SKU-RICE-BRRI92-1KG','880160100100101',120.00,150.00,90.00,1.00,'1 kg',1.00,500.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(3,'VAR-HYB-RICE-001-5KG',4,'Hybrid Rice Seeds 5kg','SKU-RICE-BRRI92-5KG','880160100100105',550.00,700.00,420.00,5.00,'5 kg',1.00,100.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(4,'VAR-HYB-MAIZE-002-1KG',5,'Hybrid Maize Seeds 1kg','SKU-MAIZE-PAC98-1KG','880160100200101',350.00,450.00,280.00,1.00,'1 kg',1.00,200.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(5,'VAR-HYB-MAIZE-002-5KG',5,'Hybrid Maize Seeds 5kg','SKU-MAIZE-PAC98-5KG','880160100200105',1600.00,2000.00,1300.00,5.00,'5 kg',1.00,40.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(6,'VAR-HYB-TOMATO-003-50G',6,'Hybrid Tomato Seeds 50g','SKU-TOMATO-ROMA-50G','880160100300150',250.00,320.00,180.00,0.05,'50g',0.10,1000.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(7,'VAR-ORG-COMPOST-004-5KG',7,'Organic Compost 5kg','SKU-COMPOST-5KG','880160100400105',80.00,100.00,60.00,5.00,'5 kg',5.00,200.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(8,'VAR-ORG-VERMI-005-1KG',8,'Vermicompost 1kg','SKU-VERMI-1KG','880160100500101',120.00,150.00,85.00,1.00,'1 kg',1.00,500.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(9,'VAR-ORG-VERMI-005-5KG',8,'Vermicompost 5kg','SKU-VERMI-5KG','880160100500105',550.00,700.00,400.00,5.00,'5 kg',1.00,100.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(10,'VAR-CHEM-UREA-006-50KG',9,'Urea Fertilizer 50kg','SKU-UREA-46-50KG','880160100600150',650.00,800.00,550.00,50.00,'50 kg',50.00,100.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(11,'VAR-BIO-NEEM-007-500ML',10,'Neem Oil 500ml','SKU-NEEM-500ML','880160100700150',450.00,550.00,350.00,0.50,'500ml',1.00,200.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(12,'VAR-BIO-NEEM-007-1LTR',10,'Neem Oil 1 Liter','SKU-NEEM-1LTR','88016010070011',850.00,1000.00,650.00,1.00,'1 L',1.00,100.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(13,'VAR-BIO-TRICO-008-500G',11,'Trichoderma 500g','SKU-TRICO-500G','880160100800150',350.00,450.00,250.00,0.50,'500g',0.50,200.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(14,'VAR-BIO-TRICO-008-1KG',11,'Trichoderma 1kg','SKU-TRICO-1KG','88016010080011',650.00,800.00,480.00,1.00,'1 kg',0.50,100.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(15,'VAR-BIO-BT-009-500ML',12,'BT Bio Insecticide 500ml','SKU-BT-500ML','880160100900150',280.00,350.00,200.00,0.50,'500ml',0.50,100.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(16,'VAR-BIO-BT-009-1LTR',12,'BT Bio Insecticide 1 Liter','SKU-BT-1LTR','88016010090011',520.00,650.00,380.00,1.00,'1 L',0.50,50.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(17,'VAR-HYB-VEGMIX-010-KIT',13,'Vegetable Seeds Collection Kit','SKU-VEGMIX-KIT','88016010100101',1200.00,1500.00,850.00,0.50,'Kit',1.00,100.00,'APPROVED','ACTIVE','2026-05-05 06:43:54','2026-05-05 06:43:54'),(996,'TEST-VC-004',2,'Test Variant BR-11 1kg','TEST-SKU-004',NULL,120.00,NULL,80.00,1.00,NULL,NULL,NULL,'APPROVED','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(997,'TEST-VC-003',1,'Test Variant 10kg','TEST-SKU-003',NULL,1300.00,NULL,900.00,10.00,NULL,NULL,NULL,'APPROVED','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(998,'TEST-VC-002',1,'Test Variant 5kg','TEST-SKU-002',NULL,700.00,NULL,500.00,5.00,NULL,NULL,NULL,'APPROVED','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(999,'TEST-VC-001',1,'Test Variant 1kg','TEST-SKU-001',NULL,150.00,NULL,100.00,1.00,NULL,NULL,NULL,'APPROVED','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(1000,'VARI-01',14,'Flower Seeds','PROD-001-1KG','22446688',450.00,NULL,500.00,NULL,NULL,NULL,100.00,'APPROVED','ACTIVE','2026-05-11 18:33:12','2026-05-11 18:33:12'),(1003,'VARI-02',14,'Flower Seeds','PROD-001-5KG','224466888',2000.00,NULL,2050.00,NULL,NULL,NULL,50.00,'APPROVED','ACTIVE','2026-05-11 18:41:06','2026-05-11 18:41:06');
/*!40000 ALTER TABLE `product_variants` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `product_code` varchar(80) NOT NULL,
  `vendor_id` bigint DEFAULT NULL,
  `category_id` bigint DEFAULT NULL,
  `subcategory_id` bigint DEFAULT NULL,
  `brand_id` bigint DEFAULT NULL,
  `unit_id` bigint DEFAULT NULL,
  `name` varchar(180) NOT NULL,
  `slug` varchar(180) DEFAULT NULL,
  `short_description` varchar(500) DEFAULT NULL,
  `full_description` text,
  `sku` varchar(120) DEFAULT NULL,
  `barcode` varchar(120) DEFAULT NULL,
  `country_of_origin` varchar(120) DEFAULT NULL,
  `min_order_quantity` decimal(38,2) DEFAULT NULL,
  `max_order_quantity` decimal(38,2) DEFAULT NULL,
  `tax_rate` decimal(38,2) DEFAULT NULL,
  `approval_status` varchar(40) NOT NULL,
  `workflow_status` varchar(40) NOT NULL,
  `publish_status` varchar(40) DEFAULT NULL,
  `lifecycle_status` varchar(40) NOT NULL,
  `status` varchar(40) NOT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `approved_by` bigint DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `product_code` (`product_code`),
  KEY `fk_products_subcategory` (`subcategory_id`),
  KEY `fk_products_brand` (`brand_id`),
  KEY `fk_products_unit` (`unit_id`),
  KEY `idx_products_vendor_id` (`vendor_id`),
  KEY `idx_products_category_id` (`category_id`),
  KEY `idx_products_approval_status` (`approval_status`),
  KEY `idx_products_lifecycle_status` (`lifecycle_status`),
  CONSTRAINT `fk_products_brand` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`),
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`),
  CONSTRAINT `fk_products_subcategory` FOREIGN KEY (`subcategory_id`) REFERENCES `subcategories` (`id`),
  CONSTRAINT `fk_products_unit` FOREIGN KEY (`unit_id`) REFERENCES `units` (`id`),
  CONSTRAINT `fk_products_vendor` FOREIGN KEY (`vendor_id`) REFERENCES `vendors` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'PROD-SMOKE-1470820007',1,1,1,1,1,'Smoke Test Product','smoke-test-product','Smoke','Smoke product',NULL,NULL,NULL,NULL,NULL,NULL,'APPROVED','LIVE','DRAFT','ACTIVE','ACTIVE','2026-05-01 17:19:24',NULL,'2026-05-01 17:19:24','2026-05-01 17:19:24'),(2,'PRD-001',2,1,1,2,1,'BR-11','br-11','HYV Rice','High Yield',NULL,NULL,NULL,NULL,NULL,NULL,'PENDING','READY_FOR_REVIEW','DRAFT','ACTIVE','ACTIVE',NULL,NULL,'2026-05-01 19:30:56','2026-05-01 19:30:56'),(3,'PRD-002',6,1,16,2,1,'Tuber','tuber','Good Quality','',NULL,NULL,NULL,NULL,NULL,NULL,'PENDING','READY_FOR_REVIEW','DRAFT','ACTIVE','ACTIVE',NULL,NULL,'2026-05-04 17:42:37','2026-05-04 17:42:37'),(4,'PROD-HYB-RICE-001',1,1,1,1,1,'Hybrid Rice Seeds BRRI Dhan 92','hybrid-rice-seeds-brri-dhan-92','High-yield hybrid rice seeds for Boro season','BRRI Dhan 92 is a high-yielding hybrid rice variety suitable for Boro season. Produces 6.5-7.5 tons per hectare with proper care. Resistant to major diseases and pests.','SKU-RICE-BRRI92','8801601001001','Bangladesh',5.00,500.00,0.00,'APPROVED','APPROVED','PUBLISHED','ACTIVE','ACTIVE',NULL,NULL,'2026-05-05 06:43:54','2026-05-05 06:43:54'),(5,'PROD-HYB-MAIZE-002',1,1,1,2,1,'Hybrid Maize Seeds Pacific 98','hybrid-maize-seeds-pacific-98','High-yield hybrid maize seeds for year-round cultivation','Pacific 98 hybrid maize seeds produce 8-10 tons per hectare. Suitable for both Rabi and Kharif seasons. Excellent disease resistance and uniform cob development.','SKU-MAIZE-PAC98','8801601001002','Bangladesh',5.00,200.00,0.00,'APPROVED','APPROVED','PUBLISHED','ACTIVE','ACTIVE',NULL,NULL,'2026-05-05 06:43:54','2026-05-05 06:43:54'),(6,'PROD-HYB-TOMATO-003',1,1,1,1,3,'Hybrid Tomato Seeds Roma NT','hybrid-tomato-seeds-roma-nt','High-yield hybrid tomato seeds with disease resistance','High-yield hybrid tomato seeds with disease resistance',NULL,NULL,NULL,0.10,50.00,0.00,'PENDING','DRAFT','PUBLISHED','ACTIVE','ACTIVE',NULL,NULL,'2026-05-05 06:43:54','2026-07-02 06:57:56'),(7,'PROD-ORG-COMPOST-004',1,2,2,1,1,'Organic Compost Fertilizer 5kg','organic-compost-fertilizer-5kg','Premium organic compost for soil health improvement','Premium organic compost for soil health improvement',NULL,NULL,NULL,5.00,1000.00,0.00,'PENDING','DRAFT','PUBLISHED','ACTIVE','ACTIVE',NULL,NULL,'2026-05-05 06:43:54','2026-07-02 06:57:27'),(8,'PROD-ORG-VERMI-005',1,2,2,2,1,'Vermicompost Organic Fertilizer','vermicompost-organic-fertilizer','Premium earthworm compost for nutrient-rich organic farming','Premium earthworm compost for nutrient-rich organic farming',NULL,NULL,NULL,1.00,500.00,0.00,'APPROVED','READY_FOR_REVIEW','PUBLISHED','ACTIVE','ACTIVE','2026-06-28 15:45:13',NULL,'2026-05-05 06:43:54','2026-07-02 06:54:25'),(9,'PROD-CHEM-UREA-006',1,2,2,2,1,'Urea Fertilizer 46% Nitrogen','urea-fertilizer-46-nitrogen','High-nitrogen urea fertilizer for rapid vegetative growth','High-nitrogen urea fertilizer for rapid vegetative growth',NULL,NULL,NULL,50.00,5000.00,0.00,'PENDING','DRAFT','PUBLISHED','ACTIVE','ACTIVE',NULL,NULL,'2026-05-05 06:43:54','2026-07-02 06:55:46'),(10,'PROD-BIO-NEEM-007',1,3,3,1,2,'Neem Oil Bio Pesticide','neem-oil-bio-pesticide','Natural neem oil biopesticide for organic pest control','Natural neem oil biopesticide for organic pest control',NULL,NULL,NULL,1.00,100.00,0.00,'APPROVED','READY_FOR_REVIEW','PUBLISHED','ACTIVE','ACTIVE','2026-06-29 07:38:01',NULL,'2026-05-05 06:43:54','2026-07-02 06:41:25'),(11,'PROD-BIO-TRICO-008',1,3,3,2,1,'Trichoderma Bio Fungicide Powder','trichoderma-bio-fungicide-powder','Beneficial fungus for soil-borne disease management','Beneficial fungus for soil-borne disease management',NULL,NULL,NULL,0.50,100.00,0.00,'APPROVED','READY_FOR_REVIEW','PUBLISHED','ACTIVE','ACTIVE','2026-06-28 15:42:10',NULL,'2026-05-05 06:43:54','2026-07-02 06:55:02'),(12,'PROD-BIO-BT-009',1,3,3,1,2,'BT Bio Insecticide Liquid','bt-bio-insecticide-liquid','Bacillus thuringiensis bioinsecticide for caterpillar control','Bacillus thuringiensis bioinsecticide for caterpillar control',NULL,NULL,NULL,0.50,50.00,0.00,'APPROVED','READY_FOR_REVIEW','PUBLISHED','ACTIVE','ACTIVE',NULL,NULL,'2026-05-05 06:43:54','2026-07-02 06:56:36'),(13,'PROD-HYB-VEGMIX-010',1,1,1,1,3,'Hybrid Vegetable Seeds Collection','hybrid-vegetable-seeds-collection','Complete hybrid vegetable seed kit for home gardeners','Complete hybrid vegetable seed kit for home gardeners',NULL,NULL,NULL,1.00,100.00,0.00,'APPROVED','READY_FOR_REVIEW','PUBLISHED','ACTIVE','ACTIVE',NULL,NULL,'2026-05-05 06:43:54','2026-07-02 07:02:41'),(14,'PRD-111',7,1,35,3,3,'Flower Seeds','flower-seeds','Winter flower seed','Winter flower seed',NULL,NULL,NULL,NULL,NULL,NULL,'APPROVED','READY_FOR_REVIEW','DRAFT','ACTIVE','ACTIVE',NULL,NULL,'2026-05-11 13:15:52','2026-07-02 06:43:18'),(15,'GR-01',NULL,7,47,3,1,'TRIMMIT','trimmit','TRIMMIT is a systemic growth regulator that reduces internode lengths of new shoots and causes earlier formation of terminal buds.','TRIMMIT is a systemic growth regulator that reduces internode lengths of new shoots and causes earlier formation of terminal buds.',NULL,NULL,NULL,NULL,NULL,NULL,'APPROVED','READY_FOR_REVIEW','DRAFT','ACTIVE','ACTIVE','2026-06-28 18:48:47',NULL,'2026-06-20 16:27:23','2026-07-02 06:52:38'),(16,'PRD-MOB-01',NULL,1,15,2,3,'Rice Seed','rice-seed','High Yield Rice seed','High Yield Rice seed',NULL,NULL,NULL,NULL,NULL,NULL,'PENDING','DRAFT','DRAFT','ACTIVE','ACTIVE',NULL,NULL,'2026-06-30 18:16:38','2026-07-07 15:58:26');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `quotation_items`
--

DROP TABLE IF EXISTS `quotation_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `quotation_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `quotation_id` bigint NOT NULL,
  `variant_id` bigint DEFAULT NULL,
  `requested_quantity` int NOT NULL,
  `quoted_price` decimal(15,2) DEFAULT NULL,
  `approved_quantity` int DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_quotation_items_quotation_id` (`quotation_id`),
  KEY `idx_quotation_items_variant_id` (`variant_id`),
  CONSTRAINT `fk_quotation_items_quotation` FOREIGN KEY (`quotation_id`) REFERENCES `quotations` (`id`),
  CONSTRAINT `fk_quotation_items_variant` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `quotation_items`
--

LOCK TABLES `quotation_items` WRITE;
/*!40000 ALTER TABLE `quotation_items` DISABLE KEYS */;
INSERT INTO `quotation_items` VALUES (2,3,3,100,545.00,100,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(3,3,4,50,345.00,50,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(4,4,10,200,635.00,200,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(5,4,9,80,535.00,80,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(6,4,14,25,635.00,25,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(7,5,12,40,835.00,40,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(8,5,16,30,505.00,30,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(9,6,17,15,1150.00,NULL,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(10,6,7,60,75.00,NULL,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(11,7,11,100,435.00,100,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(12,7,13,75,335.00,75,'2026-05-05 13:12:38','2026-05-05 13:12:38'),(13,7,15,50,265.00,50,'2026-05-05 13:12:38','2026-05-05 13:12:38');
/*!40000 ALTER TABLE `quotation_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `quotation_records`
--

DROP TABLE IF EXISTS `quotation_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `quotation_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `quotation_records`
--

LOCK TABLES `quotation_records` WRITE;
/*!40000 ALTER TABLE `quotation_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `quotation_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `quotations`
--

DROP TABLE IF EXISTS `quotations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `quotations` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `quotation_code` varchar(80) NOT NULL,
  `company_id` bigint DEFAULT NULL,
  `workflow_status` varchar(40) NOT NULL DEFAULT 'DRAFT',
  `lifecycle_status` varchar(40) NOT NULL DEFAULT 'OPEN',
  `valid_until` date DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_quotations_code` (`quotation_code`),
  KEY `idx_quotations_company_id` (`company_id`),
  CONSTRAINT `fk_quotations_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `quotations`
--

LOCK TABLES `quotations` WRITE;
/*!40000 ALTER TABLE `quotations` DISABLE KEYS */;
INSERT INTO `quotations` VALUES (3,'QUOT-GDAL-2025-001',1,'APPROVED','OPEN','2026-06-04','2026-05-05 13:12:38','2026-05-05 13:12:38'),(4,'QUOT-NFT-2025-001',2,'APPROVED','OPEN','2026-06-19','2026-05-05 13:12:38','2026-05-05 13:12:38'),(5,'QUOT-GDAL-2025-002',1,'APPROVED','OPEN','2026-07-04','2026-05-05 13:12:38','2026-05-05 13:12:38'),(6,'QUOT-NFT-2025-002',2,'PENDING','OPEN','2026-05-20','2026-05-05 13:12:38','2026-05-05 13:12:38'),(7,'QUOT-GDAL-2025-003',1,'APPROVED','OPEN','2026-08-03','2026-05-05 13:12:38','2026-05-05 13:12:38');
/*!40000 ALTER TABLE `quotations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_permissions`
--

DROP TABLE IF EXISTS `role_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role_permissions` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `role_id` bigint NOT NULL,
  `permission_id` bigint NOT NULL,
  `created_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_role_permissions_role_permission` (`role_id`,`permission_id`),
  KEY `idx_role_permissions_role_id` (`role_id`),
  KEY `idx_role_permissions_permission_id` (`permission_id`),
  CONSTRAINT `fk_role_permissions_permission` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`),
  CONSTRAINT `fk_role_permissions_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=60 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permissions`
--

LOCK TABLES `role_permissions` WRITE;
/*!40000 ALTER TABLE `role_permissions` DISABLE KEYS */;
INSERT INTO `role_permissions` VALUES (1,1,1,'2026-05-04 14:36:10'),(2,2,1,'2026-05-04 14:36:10'),(3,2,2,'2026-05-04 14:36:10'),(4,1,2,'2026-05-04 14:36:10'),(6,2,3,'2026-05-04 14:36:10'),(7,1,3,'2026-05-04 14:36:10'),(8,3,3,'2026-05-04 14:36:10'),(10,8,2,'2026-05-04 15:54:16'),(11,1,10,'2026-05-04 16:00:33'),(12,1,7,'2026-05-04 16:00:33'),(13,1,9,'2026-05-04 16:00:33'),(14,1,13,'2026-05-04 16:00:33'),(15,1,12,'2026-05-04 16:00:33'),(16,1,14,'2026-05-04 16:00:33'),(17,1,8,'2026-05-04 16:00:33'),(18,1,11,'2026-05-04 16:00:33'),(19,1,15,'2026-05-04 16:00:33'),(26,2,10,'2026-05-04 16:00:33'),(27,2,7,'2026-05-04 16:00:33'),(28,2,9,'2026-05-04 16:00:33'),(29,2,13,'2026-05-04 16:00:33'),(30,2,12,'2026-05-04 16:00:33'),(31,2,14,'2026-05-04 16:00:33'),(32,2,8,'2026-05-04 16:00:33'),(33,2,11,'2026-05-04 16:00:33'),(41,3,7,'2026-05-04 16:00:33'),(42,3,9,'2026-05-04 16:00:33'),(43,3,12,'2026-05-04 16:00:33'),(44,3,8,'2026-05-04 16:00:33'),(45,3,11,'2026-05-04 16:00:33'),(46,3,15,'2026-05-04 16:00:33'),(48,8,10,'2026-05-04 16:00:33'),(49,8,7,'2026-05-04 16:00:33'),(50,8,13,'2026-05-04 16:00:33'),(51,8,12,'2026-05-04 16:00:33'),(52,8,8,'2026-05-04 16:00:33'),(53,8,11,'2026-05-04 16:00:33'),(55,2,15,'2026-05-05 15:06:44'),(59,1,16,'2026-06-25 23:17:28');
/*!40000 ALTER TABLE `role_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `code` varchar(80) NOT NULL,
  `name` varchar(120) NOT NULL,
  `description` varchar(300) DEFAULT NULL,
  `is_system_role` bit(1) NOT NULL DEFAULT b'0',
  `status` varchar(40) NOT NULL DEFAULT 'ACTIVE',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_roles_code` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'SUPER_ADMIN','Super Admin','Full platform authority',_binary '','ACTIVE','2026-05-04 14:36:10','2026-05-04 14:36:10'),(2,'ADMIN_STAFF','Admin Staff','Operational control role',_binary '','ACTIVE','2026-05-04 14:36:10','2026-05-04 14:36:10'),(3,'VENDOR','Vendor Organization','Vendor organization role',_binary '','ACTIVE','2026-05-04 14:36:10','2026-05-04 14:36:10'),(8,'BUYER_COMPANY_STAFF','Buyer Company Staff','Buyer company operational user role',_binary '','ACTIVE','2026-05-04 15:54:16','2026-05-04 15:54:16');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shipment_items`
--

DROP TABLE IF EXISTS `shipment_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shipment_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `shipment_id` bigint NOT NULL,
  `order_item_id` bigint DEFAULT NULL,
  `product_variant_id` bigint DEFAULT NULL,
  `product_variant_name` varchar(180) DEFAULT NULL,
  `quantity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_shipment_items_shipment_id` (`shipment_id`),
  KEY `idx_shipment_items_order_item_id` (`order_item_id`),
  KEY `idx_shipment_items_variant_id` (`product_variant_id`),
  CONSTRAINT `fk_shipment_items_order_item` FOREIGN KEY (`order_item_id`) REFERENCES `order_items` (`id`),
  CONSTRAINT `fk_shipment_items_shipment` FOREIGN KEY (`shipment_id`) REFERENCES `shipments` (`id`),
  CONSTRAINT `fk_shipment_items_variant` FOREIGN KEY (`product_variant_id`) REFERENCES `product_variants` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipment_items`
--

LOCK TABLES `shipment_items` WRITE;
/*!40000 ALTER TABLE `shipment_items` DISABLE KEYS */;
INSERT INTO `shipment_items` VALUES (4,2,9,11,'Neem Oil 500ml',100),(5,2,10,13,'Trichoderma 500g',75),(6,2,11,15,'BT Bio Insecticide 500ml',50),(7,3,2,3,'Hybrid Rice Seeds 5kg',100),(8,3,3,4,'Hybrid Maize Seeds 1kg',50),(9,4,4,10,'Urea Fertilizer 50kg',200),(10,4,5,9,'Vermicompost 5kg',80),(11,4,6,14,'Trichoderma 1kg',25),(12,5,7,12,'Neem Oil 1 Liter',40),(13,5,8,16,'BT Bio Insecticide 1 Liter',30),(14,6,20,999,'Test Variant 1kg',50),(15,6,19,998,'Test Variant 5kg',15),(16,6,18,997,'Test Variant 10kg',10);
/*!40000 ALTER TABLE `shipment_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shipment_records`
--

DROP TABLE IF EXISTS `shipment_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shipment_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipment_records`
--

LOCK TABLES `shipment_records` WRITE;
/*!40000 ALTER TABLE `shipment_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `shipment_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shipment_status_history`
--

DROP TABLE IF EXISTS `shipment_status_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shipment_status_history` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `shipment_id` bigint NOT NULL,
  `old_status` varchar(40) DEFAULT NULL,
  `new_status` varchar(40) NOT NULL,
  `remarks` varchar(500) NOT NULL,
  `changed_by` varchar(160) NOT NULL,
  `changed_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_shipment_status_history_shipment_id` (`shipment_id`),
  CONSTRAINT `fk_shipment_status_history_shipment` FOREIGN KEY (`shipment_id`) REFERENCES `shipments` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipment_status_history`
--

LOCK TABLES `shipment_status_history` WRITE;
/*!40000 ALTER TABLE `shipment_status_history` DISABLE KEYS */;
INSERT INTO `shipment_status_history` VALUES (4,2,NULL,'PENDING','Order received and being processed','System','2026-04-25 00:00:00'),(5,2,'PENDING','PROCESSING','Items picked from warehouse','Warehouse Admin','2026-04-26 00:00:00'),(6,2,'PROCESSING','SHIPPED','Package handed over to courier','Logistics Manager','2026-04-26 00:00:00'),(7,2,'SHIPPED','IN_TRANSIT','Package in transit to delivery location','Courier System','2026-04-27 00:00:00'),(8,3,NULL,'PENDING','Payment received, order processing started','System','2026-05-05 13:12:38'),(9,3,'PENDING','PROCESSING','Warehouse processing order','Warehouse Admin','2026-05-05 13:12:38'),(10,4,NULL,'PENDING','Order placed, awaiting payment confirmation','System','2026-04-30 00:00:00'),(11,6,NULL,'PENDING','Shipment created','SYSTEM','2026-05-11 03:04:57');
/*!40000 ALTER TABLE `shipment_status_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shipments`
--

DROP TABLE IF EXISTS `shipments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shipments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `shipment_code` varchar(80) NOT NULL,
  `order_id` bigint DEFAULT NULL,
  `vendor_id` bigint DEFAULT NULL,
  `warehouse_id` bigint DEFAULT NULL,
  `company_id` bigint DEFAULT NULL,
  `shipping_address_label` varchar(180) DEFAULT NULL,
  `shipment_status` varchar(40) NOT NULL DEFAULT 'PENDING',
  `courier_name` varchar(160) DEFAULT NULL,
  `tracking_number` varchar(160) DEFAULT NULL,
  `dispatch_date` date DEFAULT NULL,
  `estimated_delivery_date` date DEFAULT NULL,
  `delivered_date` date DEFAULT NULL,
  `notes` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_shipments_code` (`shipment_code`),
  KEY `idx_shipments_order_id` (`order_id`),
  KEY `idx_shipments_vendor_id` (`vendor_id`),
  KEY `idx_shipments_warehouse_id` (`warehouse_id`),
  KEY `idx_shipments_company_id` (`company_id`),
  CONSTRAINT `fk_shipments_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_shipments_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `fk_shipments_vendor` FOREIGN KEY (`vendor_id`) REFERENCES `vendors` (`id`),
  CONSTRAINT `fk_shipments_warehouse` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipments`
--

LOCK TABLES `shipments` WRITE;
/*!40000 ALTER TABLE `shipments` DISABLE KEYS */;
INSERT INTO `shipments` VALUES (2,'SHP-GDAL-2025-003',8,1,1,1,'Green Delta Agro Ltd Main Warehouse','IN_TRANSIT','Pathao Courier','PTH-2025-GDAL-78432','2026-04-25','2026-05-07',NULL,'Delivery via courier service. Agricultural products handled with care.','2026-05-05 13:12:38','2026-05-05 13:12:38'),(3,'SHP-GDAL-2025-001',5,1,1,1,'Green Delta Agro Ltd Distribution Center','PROCESSING',NULL,NULL,NULL,'2026-05-08',NULL,'Order confirmed. Awaiting warehouse pickup.','2026-05-05 13:12:38','2026-05-05 13:12:38'),(4,'SHP-NFT-2025-001',6,1,2,2,'North Field Traders Regional Office','PENDING',NULL,NULL,NULL,NULL,NULL,'Awaiting full payment confirmation before shipping.','2026-05-05 13:12:38','2026-05-05 13:12:38'),(5,'SHP-GDAL-2025-002',7,1,1,1,'Green Delta Agro Ltd Main Warehouse','DRAFT',NULL,NULL,NULL,NULL,NULL,'Draft shipment created. Awaiting invoice approval.','2026-05-05 13:12:38','2026-05-05 13:12:38'),(6,'SHP-1778447097403',12,1,999,1,'Default Address','PENDING',NULL,NULL,NULL,NULL,NULL,'Shipment for order ORD-1778447089672','2026-05-11 03:04:57','2026-05-11 03:04:57');
/*!40000 ALTER TABLE `shipments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subcategories`
--

DROP TABLE IF EXISTS `subcategories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subcategories` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `subcategory_code` varchar(80) NOT NULL,
  `category_id` bigint DEFAULT NULL,
  `name` varchar(160) NOT NULL,
  `slug` varchar(180) DEFAULT NULL,
  `description` varchar(500) DEFAULT NULL,
  `sort_order` int DEFAULT NULL,
  `approval_status` varchar(40) NOT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `subcategory_code` (`subcategory_code`),
  KEY `idx_subcategories_category_id` (`category_id`),
  CONSTRAINT `fk_subcategories_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=49 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subcategories`
--

LOCK TABLES `subcategories` WRITE;
/*!40000 ALTER TABLE `subcategories` DISABLE KEYS */;
INSERT INTO `subcategories` VALUES (1,'SUB-HYBRID-SEEDS',1,'Hybrid Seeds','hybrid-seeds','Hybrid seed products',1,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(2,'SUB-ORGANIC-FERTILIZER',2,'Organic Fertilizer','organic-fertilizer','Organic crop nutrition inputs',2,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(3,'SUB-BIO-PESTICIDE',3,'Bio Pesticide','bio-pesticide','Bio pest management inputs',3,'APPROVED','ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(4,'SUB-NEMA',3,'Nematicide','nematicide','',NULL,'APPROVED','ACTIVE','2026-05-02 08:38:25','2026-05-02 08:38:25'),(5,'SUB-BAC',3,'Bactericides','bactericides','',NULL,'APPROVED','ACTIVE','2026-05-02 08:40:07','2026-05-02 08:40:07'),(6,'SUB-INSEC',3,'Insecticides','insecticides','',NULL,'APPROVED','ACTIVE','2026-05-02 08:41:27','2026-05-02 08:41:27'),(7,'SUB-HERBI',3,'Herbicides','herbicides','',NULL,'APPROVED','ACTIVE','2026-05-02 08:41:59','2026-05-02 08:41:59'),(8,'SUB-FUNGI',3,'Fungicides','fungicides','',NULL,'APPROVED','ACTIVE','2026-05-02 08:42:32','2026-05-02 08:42:32'),(9,'SUB-MITI',3,'Miticide','miticide','',NULL,'APPROVED','ACTIVE','2026-05-02 08:43:42','2026-05-02 08:43:42'),(10,'SUB-ADJ',3,'Adjuvants','adjuvants','',NULL,'APPROVED','ACTIVE','2026-05-02 08:44:28','2026-05-02 08:44:28'),(11,'SUB-EVS',1,'Exotic Vegetable Seeds','exotic-vegetable-seeds','',NULL,'APPROVED','ACTIVE','2026-05-02 10:32:37','2026-05-02 10:32:37'),(12,'SUB-PLUSE',1,'Pulse Crop','pulse-crop','',NULL,'APPROVED','ACTIVE','2026-05-02 10:33:33','2026-05-02 10:33:33'),(13,'SUB-FVS',1,'Leafy Vegetable Seeds','leafy-vegetable-seeds','',NULL,'APPROVED','ACTIVE','2026-05-02 10:34:29','2026-05-02 10:34:29'),(14,'SUB-FCS',1,'Field Crop Seed','field-crop-seed','',NULL,'APPROVED','ACTIVE','2026-05-02 10:35:24','2026-05-02 10:35:24'),(15,'SUB-DESI',1,'Desi Seed','desi-seed','',NULL,'APPROVED','ACTIVE','2026-05-02 10:35:53','2026-05-02 10:35:53'),(16,'SUB-TUBER',1,'Tuber Seed','tuber-seed','',NULL,'APPROVED','ACTIVE','2026-05-02 10:36:17','2026-05-02 10:36:17'),(17,'SUB-ORGANIC',2,'Organic Fertilizer','organic-fertilizer','',NULL,'APPROVED','ACTIVE','2026-05-02 10:37:51','2026-05-02 10:37:51'),(18,'SUB-BIO',2,'Bio Fertilizer','bio-fertilizer','',NULL,'APPROVED','ACTIVE','2026-05-02 10:38:26','2026-05-02 10:38:26'),(19,'SUB-SOLUBLE',2,'Water Soluble Fertilizers','water-soluble-fertilizers','',NULL,'APPROVED','ACTIVE','2026-05-02 10:39:12','2026-05-02 10:39:12'),(20,'SUB-LIQUID',2,'Liquid Fertilizers','liquid-fertilizers','',NULL,'APPROVED','ACTIVE','2026-05-02 10:39:42','2026-05-02 10:39:42'),(21,'SUB-ROOT-BOOSTER',2,'Root Booster Fertilizers','root-booster-fertilizers','',NULL,'APPROVED','ACTIVE','2026-05-02 10:40:45','2026-05-02 10:40:45'),(22,'SUB-MICRONUTRIENT',2,'Micronutrients Fertilizers','micronutrients-fertilizers','',NULL,'APPROVED','ACTIVE','2026-05-02 10:42:03','2026-05-02 10:42:03'),(23,'SUB-BULK',2,'Bulk Fertilizers','bulk-fertilizers','',NULL,'APPROVED','ACTIVE','2026-05-02 10:42:44','2026-05-02 10:42:44'),(24,'SUB-RP',8,'Rain Pipe','rain-pipe','',NULL,'APPROVED','ACTIVE','2026-05-02 10:44:30','2026-05-02 10:44:30'),(25,'SUB-DIA',8,'Drip Irrigation Accessories','drip-irrigation-accessories','',NULL,'APPROVED','ACTIVE','2026-05-02 10:45:09','2026-05-02 10:45:09'),(26,'SUB-SPRINKLER',8,'Sprinkler','sprinkler','',NULL,'APPROVED','ACTIVE','2026-05-02 10:45:47','2026-05-02 10:45:47'),(27,'SUB-GB',9,'Grow Bag','grow-bag','',NULL,'APPROVED','ACTIVE','2026-05-02 10:46:58','2026-05-02 10:46:58'),(28,'SUB-GK',9,'Gardening Kit','gardening-kit','',NULL,'APPROVED','ACTIVE','2026-05-02 10:47:27','2026-05-02 10:47:27'),(29,'SUB-CP',9,'Coco Peat','coco-peat','',NULL,'APPROVED','ACTIVE','2026-05-02 11:03:51','2026-05-02 11:03:51'),(30,'SUB-REPOTTING',9,'Repotting Mat','repotting-mat','',NULL,'APPROVED','ACTIVE','2026-05-02 11:05:12','2026-05-02 11:05:12'),(31,'SUB-SPRAY',9,'Spray Pumps','spray-pumps','',NULL,'APPROVED','ACTIVE','2026-05-02 11:07:42','2026-05-02 11:07:42'),(32,'SUB-ACCESSORIES',9,'Accessories','accessories','',NULL,'APPROVED','ACTIVE','2026-05-02 11:09:23','2026-05-02 11:09:23'),(33,'SUB-NET',9,'Garden Shade Net','garden-shade-net','',NULL,'APPROVED','ACTIVE','2026-05-02 11:10:25','2026-05-02 11:10:25'),(34,'SUB-Tool',9,'Tools','tools','',NULL,'APPROVED','ACTIVE','2026-05-02 11:10:45','2026-05-02 11:10:45'),(35,'SUB-FLOWER',9,'Flower Seed','flower-seed','',NULL,'APPROVED','ACTIVE','2026-05-02 11:11:16','2026-05-02 11:11:16'),(36,'SUB-MOWER',9,'Lawn Mowers','lawn-mowers','',NULL,'APPROVED','ACTIVE','2026-05-02 11:12:41','2026-05-02 11:12:41'),(37,'SUB-VERMI',6,'Vermicompost Bed','vermicompost-bed','',NULL,'APPROVED','ACTIVE','2026-05-02 11:14:41','2026-05-02 11:14:41'),(38,'SUB-TRAP',6,'Traps','traps','',NULL,'APPROVED','ACTIVE','2026-05-02 11:16:27','2026-05-02 11:16:27'),(39,'SUB-WEEDmat',6,'Weed Mat','weed-mat','',NULL,'APPROVED','ACTIVE','2026-05-02 11:17:24','2026-05-02 11:17:24'),(40,'SUB-AZOLLA',6,'Azolla Bed','azolla-bed','',NULL,'APPROVED','ACTIVE','2026-05-02 11:18:58','2026-05-02 11:18:58'),(41,'SUB-STT',6,'Soil Testing Tools','soil-testing-tools','',NULL,'APPROVED','ACTIVE','2026-05-02 11:20:35','2026-05-02 11:20:35'),(42,'SUB-WEEDER',6,'Weeders','weeders','',NULL,'APPROVED','ACTIVE','2026-05-02 11:21:13','2026-05-02 11:21:13'),(43,'SUB-AHT',6,'Agro Hand Tools','agro-hand-tools','',NULL,'APPROVED','ACTIVE','2026-05-02 11:22:35','2026-05-02 11:22:35'),(44,'SUB-MULCHING',6,'Mulching Paper','mulching-paper','',NULL,'APPROVED','ACTIVE','2026-05-02 11:23:27','2026-05-02 11:23:27'),(45,'SUB-HUMIC',7,'Humic Acid','humic-acid','',NULL,'APPROVED','ACTIVE','2026-05-02 11:26:25','2026-05-02 11:26:25'),(46,'SUB-YB',7,'Yield Booster','yield-booster','',NULL,'APPROVED','ACTIVE','2026-05-02 11:27:04','2026-05-02 11:27:04'),(47,'SUB-PGR',7,'PGR','pgr','',NULL,'APPROVED','ACTIVE','2026-05-02 11:27:38','2026-05-02 11:27:38'),(48,'SUB-PH',7,'pH Controller','ph-controller','',NULL,'APPROVED','ACTIVE','2026-05-02 11:29:36','2026-05-02 11:29:36');
/*!40000 ALTER TABLE `subcategories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `units`
--

DROP TABLE IF EXISTS `units`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `units` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `unit_code` varchar(80) NOT NULL,
  `name` varchar(120) NOT NULL,
  `short_name` varchar(40) DEFAULT NULL,
  `description` varchar(500) DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unit_code` (`unit_code`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `units`
--

LOCK TABLES `units` WRITE;
/*!40000 ALTER TABLE `units` DISABLE KEYS */;
INSERT INTO `units` VALUES (1,'KG','Kilogram','kg',NULL,'ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(2,'LTR','Liter','L',NULL,'ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(3,'PCS','Piece','pcs',NULL,'ACTIVE','2026-05-01 17:00:20','2026-05-01 17:00:20'),(4,'GRAM','Gram','g','','ACTIVE','2026-05-03 10:40:12','2026-05-03 10:40:12');
/*!40000 ALTER TABLE `units` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_roles`
--

DROP TABLE IF EXISTS `user_roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_roles` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `role_id` bigint NOT NULL,
  `created_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_roles_user_role` (`user_id`,`role_id`),
  KEY `idx_user_roles_user_id` (`user_id`),
  KEY `idx_user_roles_role_id` (`role_id`),
  CONSTRAINT `fk_user_roles_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  CONSTRAINT `fk_user_roles_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_roles`
--

LOCK TABLES `user_roles` WRITE;
/*!40000 ALTER TABLE `user_roles` DISABLE KEYS */;
INSERT INTO `user_roles` VALUES (2,2,3,'2026-05-04 14:36:10'),(5,6,2,'2026-05-04 15:54:16'),(6,7,8,'2026-05-04 15:54:16'),(7,8,3,'2026-05-24 00:34:57'),(8,9,3,'2026-05-24 00:44:44'),(9,10,3,'2026-05-24 01:12:35'),(10,11,3,'2026-05-24 01:12:58'),(11,12,3,'2026-05-24 01:19:25'),(12,13,3,'2026-05-24 01:20:36'),(13,14,3,'2026-05-24 01:21:34'),(14,15,3,'2026-05-24 01:25:09'),(15,16,8,'2026-05-27 17:18:52'),(16,17,3,'2026-05-27 17:19:16'),(19,1,1,'2026-06-25 23:25:12'),(21,18,3,'2026-06-28 20:50:04'),(22,20,8,'2026-06-29 00:29:04');
/*!40000 ALTER TABLE `user_roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_code` varchar(80) NOT NULL,
  `full_name` varchar(160) NOT NULL,
  `email` varchar(160) NOT NULL,
  `phone` varchar(60) NOT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `user_type` varchar(40) NOT NULL DEFAULT 'PLATFORM',
  `status` varchar(40) NOT NULL DEFAULT 'ACTIVE',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_code` (`user_code`),
  UNIQUE KEY `uk_users_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'USR-ADM-001','Mariam Akter','mariam@krishisheba.local','+8801700000001','$2a$10$D7zo4pTxiZNCQ0SbaSaF..0RzRfUjKHB9h2POi8nBE3zOtpHO5ng2','PLATFORM','ACTIVE','2026-05-04 14:36:10','2026-05-04 15:54:24'),(2,'USR-VEN-014','Rafiqul Islam','rafiqul@delta-input.local','+8801700000002','$2b$10$tJE4VlHO5DJYV6jDj1f/p.NTzCzl6ZMXe2q5.n5rXD5co.Q/.xOJu','VENDOR','ACTIVE','2026-05-04 14:36:10','2026-05-04 15:54:24'),(6,'USR-ADM-002','Tanvir Hasan','tanvir@krishisheba.local','+8801700000003','$2a$10$JEnlmnNZlmDpir7KJM49MenpFdFXHlOCRjahaVnUAm04LWa79iMHu','PLATFORM','ACTIVE','2026-05-04 15:54:16','2026-05-04 15:54:24'),(7,'USR-BUY-021','Nabila Rahman','nabila@greenfield.local','+8801700000004','$2a$10$WZlo6U1KwnlYkrpoxmfcV.1ItD/V/xbH9r05PNS2dx81YgPCRqrr2','BUYER_COMPANY','ACTIVE','2026-05-04 15:54:16','2026-06-30 15:12:08'),(8,'USR-E069B0C9','John Doe','test@example.com','+8801700000001','$2a$10$5Y0s5e6kQUwkanX09g5NNeCdtQs091a7RFdCaqUoRjO3bkUiVXQUW','VENDOR','ACTIVE','2026-05-24 00:34:57','2026-05-24 00:43:44'),(9,'USR-A5098503','Sarah Ahmed','sarah@greenagro.com','+8801800000001','$2a$10$wRLrhHFo3bLfk/SiorZ5FecFjYD22Hg5tgVOG8bQCYmBgWMSEcg/a','VENDOR','INACTIVE','2026-05-24 00:44:44','2026-05-24 00:44:44'),(10,'USR-89D3C33E','New Test User','newtest@example.com','+8801900000002','$2a$10$I4Dq.SjoLQRVp0IgZgzrDeAcNoKs7PoCliFy7eei1tz4t8EI2Z1DS','VENDOR','INACTIVE','2026-05-24 01:12:34','2026-05-24 01:12:34'),(11,'USR-02DBEE2E','Akib Test','akibuddin111@gmail.com','+8801900000003','$2a$10$gyWsawdSNzgQqwSqAsHts.tWfQcBI/y0EvMtKGbQIakWDPMAIbu9a','VENDOR','INACTIVE','2026-05-24 01:12:58','2026-05-24 01:12:58'),(12,'USR-3A13A660','Gmail Test User','akibuddin111+test@gmail.com','+8801900000005','$2a$10$sFFGX6lbgM2bbEKOHVHjrO6oxQt8KtB8TJeQ9MPJwqpiHHwAEe/rm','VENDOR','ACTIVE','2026-05-24 01:19:25','2026-06-29 13:35:05'),(13,'USR-2D9B55A3','Password Test User','akibuddin111+test2@gmail.com','+8801900000006','$2a$10$BAskxs.fggP5b0a1T2zuxubhMnbpzOd6kflIJo3AcFBD2H43NSkO2','VENDOR','ACTIVE','2026-05-24 01:20:36','2026-06-28 20:49:16'),(14,'USR-4783FFCD','Final Test User','akibuddin111+finaltest@gmail.com','+8801900000007','$2a$10$L9znt.4rloauttpXIhp5x..aOnPWLHpqUa0NWa5ssnVJuPRC842.a','VENDOR','ACTIVE','2026-05-24 01:21:34','2026-06-28 21:37:20'),(15,'USR-CA98691D','Complete Test User','completetest@example.com','+8801900000008','$2a$10$9yekNkwzG/Yd7JqPTLt3uuxQNyOXf8QUcBUCvgfkn2qlD3SRhPYn.','VENDOR','ACTIVE','2026-05-24 01:25:09','2026-05-24 01:25:09'),(16,'USR-05569575','New Test User','newtest1779880731@example.com','+880171234567','$2a$10$DymwdpswvUqs0zFasEqyCudS4i4MW0p8iTRltOu9ogOAbAq5reRWK','BUYER_COMPANY','ACTIVE','2026-05-27 17:18:52','2026-05-27 17:18:52'),(17,'USR-9038B899','Vendor Test User','vendortest1779880755@example.com','+880171234568','$2a$10$S3FbbD0/QEeBrAUGi8QoyegfQ1BM42Oz2MFhLX.6omis2X/xE0oKa','VENDOR','ACTIVE','2026-05-27 17:19:16','2026-05-27 17:19:16'),(18,'USR-AAFECACA','Nafis Nafis','nafisnafis@gmail.com','01789795536','$2a$10$1wsC6x67vig/sgcN8DgVKur6j9MElNcjg.adi7PWVQmc6q2CdM0ua','VENDOR','ACTIVE','2026-05-27 20:21:24','2026-06-29 13:31:26'),(20,'USR-00001','New Platform User','user@krishisheba.com','+8801700000000',NULL,'BUYER_COMPANY','ACTIVE','2026-06-28 21:37:59','2026-06-29 00:28:53');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vendor_records`
--

DROP TABLE IF EXISTS `vendor_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vendor_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vendor_records`
--

LOCK TABLES `vendor_records` WRITE;
/*!40000 ALTER TABLE `vendor_records` DISABLE KEYS */;
INSERT INTO `vendor_records` VALUES (1,'2026-05-01 22:30:54.000000','2026-05-01 22:30:54.000000','{\"name\":\"Agro Supply Hub\",\"code\":\"VEN-ASH\",\"companyName\":\"Agro Supply Hub\",\"onboardingStatus\":\"APPROVED\",\"approvalStatus\":\"APPROVED\",\"lifecycleStatus\":\"ACTIVE\",\"contactPerson\":\"Vendor Admin\",\"phone\":\"+8801700000010\",\"email\":\"vendor@example.com\"}','vendor');
/*!40000 ALTER TABLE `vendor_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vendors`
--

DROP TABLE IF EXISTS `vendors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vendors` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `vendor_code` varchar(80) NOT NULL,
  `company_id` bigint DEFAULT NULL,
  `vendor_name` varchar(180) NOT NULL,
  `vendor_type` varchar(80) DEFAULT NULL,
  `registration_no` varchar(120) DEFAULT NULL,
  `trade_license_no` varchar(120) DEFAULT NULL,
  `tin_no` varchar(120) DEFAULT NULL,
  `contact_person_name` varchar(160) DEFAULT NULL,
  `contact_person_phone` varchar(60) DEFAULT NULL,
  `contact_person_email` varchar(160) DEFAULT NULL,
  `onboarding_status` varchar(40) NOT NULL,
  `approval_status` varchar(40) NOT NULL,
  `lifecycle_status` varchar(40) NOT NULL,
  `status` varchar(40) NOT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `approved_by` bigint DEFAULT NULL,
  `rejection_reason` varchar(500) DEFAULT NULL,
  `suspension_reason` varchar(500) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `vendor_code` (`vendor_code`),
  KEY `fk_vendors_company` (`company_id`),
  KEY `idx_vendors_approval_status` (`approval_status`),
  KEY `idx_vendors_lifecycle_status` (`lifecycle_status`),
  CONSTRAINT `fk_vendors_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vendors`
--

LOCK TABLES `vendors` WRITE;
/*!40000 ALTER TABLE `vendors` DISABLE KEYS */;
INSERT INTO `vendors` VALUES (1,'VEN-ASH',1,'Agro Supply Hub','SUPPLIER',NULL,NULL,NULL,'Vendor Admin','+8801700000010','vendor@example.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-05-01 17:08:19',NULL,NULL,NULL,'2026-05-01 17:00:20','2026-05-01 17:08:19'),(2,'VEND-001',3,'Bismillah Agro',NULL,NULL,NULL,NULL,'Karim mia','01988776655','karim@gmail.com','REJECTED','REJECTED','ACTIVE','ACTIVE','2026-05-01 19:02:11',NULL,NULL,NULL,'2026-05-01 19:01:52','2026-05-10 14:43:00'),(3,'VN-KAFA',4,'Kafa International',NULL,NULL,NULL,NULL,'Atif Islam','01788364567','atif@gmail.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-07-07 19:51:01',NULL,NULL,NULL,'2026-05-02 01:05:47','2026-07-07 19:51:01'),(4,'VN-HT',5,'Haque Traders',NULL,NULL,NULL,NULL,'Abdul Haque','01697978733','abdulhaque@gmail.com','APPROVED','APPROVED','SUSPENDED','SUSPENDED','2026-05-10 15:11:13',NULL,NULL,NULL,'2026-05-02 01:09:28','2026-05-10 15:32:19'),(5,'VN-HE',8,'Hazi Enterprize',NULL,NULL,NULL,NULL,'Hazi Mia','01773663786','hazimia@gmail.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-05-10 15:31:59',NULL,NULL,NULL,'2026-05-02 01:11:10','2026-05-10 15:31:59'),(6,'VN-MAE',6,'Malini Agro Enterprise',NULL,NULL,NULL,NULL,'Sapan Mia','01735755587','sapan@gmail.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-05-05 09:11:37',NULL,NULL,NULL,'2026-05-02 01:13:19','2026-05-05 09:11:37'),(7,'VN-AA',9,'Akib Agro',NULL,NULL,NULL,NULL,'Akib','0)1798098908','akib@gmail.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-05-10 15:28:32',NULL,NULL,NULL,'2026-05-10 15:20:10','2026-05-10 15:28:32'),(8,'VEN-1779561297029',NULL,'Test Vendor Ltd','AGRICULTURE',NULL,'TEST123','TIN123','John Doe','+8801700000001','test@example.com','APPROVAL_PENDING','PENDING','ACTIVE','ACTIVE',NULL,NULL,NULL,NULL,'2026-05-23 18:34:57','2026-05-23 18:34:57'),(9,'VEN-1779561883646',NULL,'Green Agro Products','FERTILIZERS',NULL,NULL,NULL,'Sarah Ahmed','+8801800000001','sarah@greenagro.com','APPROVAL_PENDING','PENDING','ACTIVE','ACTIVE',NULL,NULL,NULL,NULL,'2026-05-23 18:44:44','2026-05-23 18:44:44'),(10,'VEN-1779563554398',NULL,'Email Test Company','TEST',NULL,NULL,NULL,'New Test User','+8801900000002','newtest@example.com','APPROVAL_PENDING','PENDING','ACTIVE','ACTIVE',NULL,NULL,NULL,NULL,'2026-05-23 19:12:34','2026-05-23 19:12:34'),(11,'VEN-1779563577798',NULL,'Real Email Test','TEST',NULL,NULL,NULL,'Akib Test','+8801900000003','akibuddin111@gmail.com','APPROVAL_PENDING','PENDING','ACTIVE','ACTIVE',NULL,NULL,NULL,NULL,'2026-05-23 19:12:58','2026-05-23 19:12:58'),(12,'VEN-1779563964730',NULL,'Gmail Test Company','TEST',NULL,NULL,NULL,'Gmail Test User','+8801900000005','akibuddin111+test@gmail.com','APPROVAL_PENDING','PENDING','ACTIVE','ACTIVE',NULL,NULL,NULL,NULL,'2026-05-23 19:19:25','2026-05-23 19:19:25'),(13,'VEN-1779564035953',NULL,'Fixed Password Test','TEST',NULL,NULL,NULL,'Password Test User','+8801900000006','akibuddin111+test2@gmail.com','APPROVAL_PENDING','PENDING','ACTIVE','ACTIVE',NULL,NULL,NULL,NULL,'2026-05-23 19:20:36','2026-05-23 19:20:36'),(14,'VEN-1779564093578',NULL,'Final Email Test','TEST',NULL,NULL,NULL,'Final Test User','+8801900000007','akibuddin111+finaltest@gmail.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-06-28 18:31:06',NULL,NULL,NULL,'2026-05-23 19:21:34','2026-06-28 18:31:06'),(15,'VEN-1779564308994',NULL,'Complete Test Vendor','FULL_TEST',NULL,NULL,NULL,'Complete Test User','+8801900000008','completetest@example.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-06-28 18:30:55',NULL,NULL,NULL,'2026-05-23 19:25:09','2026-06-28 18:30:55'),(16,'VEN-1779880755749',NULL,'New Test Vendor 1779880755','MANUFACTURER',NULL,NULL,NULL,'Vendor Test User','+880171234568','vendortest1779880755@example.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-06-06 11:58:43',NULL,NULL,NULL,'2026-05-27 11:19:16','2026-06-06 11:58:44'),(17,'VEN-1779891684163',NULL,'Nafis agro ltd','WHOLESALER','743267827326','87326876237','62387462387672','Nafis Nafis','01789795536','nafisnafis@gmail.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-06-26 10:23:25',NULL,NULL,NULL,'2026-05-27 14:21:24','2026-06-26 10:23:25'),(18,'ehewh',10,'fghfwhei',NULL,NULL,NULL,NULL,'wehdfuihifw','3985792','dfhg@gmail.com','APPROVED','APPROVED','ACTIVE','ACTIVE','2026-06-25 08:12:19',NULL,NULL,NULL,'2026-06-19 04:03:23','2026-06-25 08:12:19'),(19,'VN-05',9,'Rusel Uddin',NULL,NULL,NULL,NULL,'Russel','01789895536','russel@gmail.com','APPROVED','APPROVED','DELETED','DELETED','2026-07-07 19:50:02',NULL,NULL,NULL,'2026-06-19 12:21:08','2026-07-07 19:50:11');
/*!40000 ALTER TABLE `vendors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `warehouses`
--

DROP TABLE IF EXISTS `warehouses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `warehouses` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `warehouse_code` varchar(80) NOT NULL,
  `company_id` bigint DEFAULT NULL,
  `warehouse_name` varchar(180) NOT NULL,
  `location` varchar(500) DEFAULT NULL,
  `status` varchar(40) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `warehouse_code` (`warehouse_code`),
  KEY `idx_warehouses_company_id` (`company_id`),
  CONSTRAINT `fk_warehouses_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=1002 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `warehouses`
--

LOCK TABLES `warehouses` WRITE;
/*!40000 ALTER TABLE `warehouses` DISABLE KEYS */;
INSERT INTO `warehouses` VALUES (1,'WH-DHK-01',1,'Dhaka Central Warehouse','Dhaka','ACTIVE','2026-05-01 17:24:13','2026-05-01 17:24:13'),(2,'WH-CTG-01',2,'Chattogram Regional Warehouse','Chattogram','ACTIVE','2026-05-01 17:24:13','2026-05-01 17:24:13'),(998,'TWC-998',1,'Test Warehouse Chittagong','Chittagong','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(999,'TWD-999',1,'Test Warehouse Dhaka','Dhaka','ACTIVE','2026-05-10 20:45:17','2026-05-10 20:45:17'),(1001,'WH-02',5,'Nafis Warehouse','Brahmanbaria','ACTIVE','2026-06-20 16:45:44','2026-06-20 16:45:44');
/*!40000 ALTER TABLE `warehouses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `workflow_records`
--

DROP TABLE IF EXISTS `workflow_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `workflow_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `data_json` tinytext NOT NULL,
  `record_type` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `workflow_records`
--

LOCK TABLES `workflow_records` WRITE;
/*!40000 ALTER TABLE `workflow_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `workflow_records` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-08  3:03:23
