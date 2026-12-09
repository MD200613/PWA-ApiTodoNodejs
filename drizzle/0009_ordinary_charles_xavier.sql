ALTER TABLE `reservations` ADD `transactionId` varchar(36);--> statement-breakpoint
ALTER TABLE `reservations` ADD `status` varchar(50) DEFAULT 'pending' NOT NULL;