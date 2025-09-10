CREATE TYPE "public"."account_type" AS ENUM('SAVINGS', 'CURRENT');--> statement-breakpoint
CREATE TYPE "public"."day_of_week" AS ENUM('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY');--> statement-breakpoint
CREATE TYPE "public"."establishment_type" AS ENUM('BAR', 'RESTAURANT_CUM_BAR', 'LIQUOR_SHOP', 'PUB', 'LOUNGE', 'RESTAURANT');--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('SUPER_ADMIN', 'ADMIN', 'MANAGER', 'USER');--> statement-breakpoint
CREATE TYPE "public"."pass_type" AS ENUM('GOLD', 'SILVER', 'CRYSTAL');--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" varchar(255) NOT NULL,
	"password" varchar(255) NOT NULL,
	"role" "role" NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "owner" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar,
	"email" varchar,
	"mobile_number" varchar(10) NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "owner_mobile_number_unique" UNIQUE("mobile_number")
);
--> statement-breakpoint
CREATE TABLE "outlet" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner_id" uuid,
	"is_verified" boolean DEFAULT false,
	"details_id" uuid,
	"legal_document_id" uuid,
	"manager_id" uuid,
	"timing_id" uuid,
	"bartender_id" uuid,
	"gold_collection_id" uuid,
	"silver_collection_id" uuid,
	"crystal_collection_id" uuid,
	"infinity_pass_id" uuid,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "outlet_details" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255),
	"address" text,
	"contact_number" varchar(10),
	"latitude" double precision,
	"longitude" double precision,
	"country" varchar(100),
	"pincode" varchar(6),
	"s3_urls" text[],
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "outlet_legal_document" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"fssai_number" varchar(14),
	"fssai_url" text,
	"on_shop_license_url" text,
	"off_shop_license_url" text,
	"pan_card_number" varchar(10),
	"pan_card_url" text,
	"gst_number" varchar(15),
	"bank_account_number" varchar(30),
	"bank_account_type" "account_type",
	"bank_ifsc_code" varchar(11),
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "outlet_manager" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255),
	"contact_number" varchar(10),
	"email" varchar(320),
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "outlet_timing" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"establishment_type" "establishment_type",
	"hotel_stay" boolean DEFAULT false,
	"event_space" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "outlet_bartender" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255),
	"contact_number" varchar(10),
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "outlet_timing_slot" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"outlet_timing_id" uuid,
	"day" "day_of_week",
	"opening_time" time,
	"closing_time" time,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "collection" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tier" "pass_type" NOT NULL,
	"pegs_per_day" integer NOT NULL,
	"label_one" varchar(255),
	"label_two" varchar(255),
	"start_date" date NOT NULL,
	"end_date" date NOT NULL,
	"booking_price" integer NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "liquor" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"collection_id" uuid NOT NULL,
	"category" varchar(256) NOT NULL,
	"starting_price" integer NOT NULL,
	"brand_names" varchar(256)[] NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "infinity_pass" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"start_time" time NOT NULL,
	"end_time" time NOT NULL,
	"special_offer" varchar(255),
	"cuisine" varchar(255),
	"liquor_type" varchar(255),
	"days" "day_of_week"[] NOT NULL,
	"price" integer NOT NULL,
	"commission" integer DEFAULT 300 NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "ticket" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"tier" "pass_type" NOT NULL,
	"collection_id" uuid,
	"is_expired" boolean DEFAULT false NOT NULL,
	"booking_date" date NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "ticket_item" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"ticket_id" uuid NOT NULL,
	"category" varchar(100) NOT NULL,
	"brand_names" varchar(255) NOT NULL,
	"pegs" integer NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_owner_id_owner_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."owner"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_details_id_outlet_details_id_fk" FOREIGN KEY ("details_id") REFERENCES "public"."outlet_details"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_legal_document_id_outlet_legal_document_id_fk" FOREIGN KEY ("legal_document_id") REFERENCES "public"."outlet_legal_document"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_manager_id_outlet_manager_id_fk" FOREIGN KEY ("manager_id") REFERENCES "public"."outlet_manager"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_timing_id_outlet_timing_id_fk" FOREIGN KEY ("timing_id") REFERENCES "public"."outlet_timing"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_bartender_id_outlet_bartender_id_fk" FOREIGN KEY ("bartender_id") REFERENCES "public"."outlet_bartender"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_gold_collection_id_collection_id_fk" FOREIGN KEY ("gold_collection_id") REFERENCES "public"."collection"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_silver_collection_id_collection_id_fk" FOREIGN KEY ("silver_collection_id") REFERENCES "public"."collection"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_crystal_collection_id_collection_id_fk" FOREIGN KEY ("crystal_collection_id") REFERENCES "public"."collection"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet" ADD CONSTRAINT "outlet_infinity_pass_id_infinity_pass_id_fk" FOREIGN KEY ("infinity_pass_id") REFERENCES "public"."infinity_pass"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "outlet_timing_slot" ADD CONSTRAINT "outlet_timing_slot_outlet_timing_id_outlet_timing_id_fk" FOREIGN KEY ("outlet_timing_id") REFERENCES "public"."outlet_timing"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "liquor" ADD CONSTRAINT "liquor_collection_id_collection_id_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."collection"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ticket" ADD CONSTRAINT "ticket_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ticket_item" ADD CONSTRAINT "ticket_item_ticket_id_ticket_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."ticket"("id") ON DELETE no action ON UPDATE no action;