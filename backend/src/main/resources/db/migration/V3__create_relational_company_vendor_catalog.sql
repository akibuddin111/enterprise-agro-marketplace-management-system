create table if not exists companies (
    id bigint auto_increment primary key,
    company_code varchar(80) not null unique,
    company_name varchar(180) not null,
    company_type varchar(40) not null,
    trade_license_no varchar(120),
    tin_no varchar(120),
    bin_no varchar(120),
    email varchar(160),
    phone varchar(60),
    website varchar(200),
    country varchar(80),
    division varchar(80),
    district varchar(80),
    upazila varchar(80),
    address_line varchar(500),
    address_line_2 varchar(500),
    city varchar(120),
    postal_code varchar(40),
    logo_url varchar(500),
    contact_person_name varchar(160),
    contact_person_phone varchar(60),
    contact_person_email varchar(160),
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp
);

create table if not exists categories (
    id bigint auto_increment primary key,
    category_code varchar(80) not null unique,
    name varchar(160) not null,
    slug varchar(180),
    description varchar(500),
    image_url varchar(500),
    sort_order int,
    approval_status varchar(40) not null,
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp
);

create table if not exists subcategories (
    id bigint auto_increment primary key,
    subcategory_code varchar(80) not null unique,
    category_id bigint,
    name varchar(160) not null,
    slug varchar(180),
    description varchar(500),
    sort_order int,
    approval_status varchar(40) not null,
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_subcategories_category foreign key (category_id) references categories(id)
);

create table if not exists brands (
    id bigint auto_increment primary key,
    brand_code varchar(80) not null unique,
    name varchar(160) not null,
    slug varchar(180),
    description varchar(500),
    logo_url varchar(500),
    approval_status varchar(40) not null,
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp
);

create table if not exists units (
    id bigint auto_increment primary key,
    unit_code varchar(80) not null unique,
    name varchar(120) not null,
    short_name varchar(40),
    description varchar(500),
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp
);

create table if not exists product_attributes (
    id bigint auto_increment primary key,
    attribute_code varchar(80) not null unique,
    name varchar(120) not null,
    input_type varchar(40) not null,
    description varchar(500),
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp
);

create table if not exists product_attribute_values (
    id bigint auto_increment primary key,
    attribute_value_code varchar(80) not null unique,
    attribute_id bigint,
    value varchar(160) not null,
    sort_order int,
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_product_attribute_values_attribute foreign key (attribute_id) references product_attributes(id)
);

create table if not exists vendors (
    id bigint auto_increment primary key,
    vendor_code varchar(80) not null unique,
    company_id bigint,
    vendor_name varchar(180) not null,
    vendor_type varchar(80),
    registration_no varchar(120),
    trade_license_no varchar(120),
    tin_no varchar(120),
    contact_person_name varchar(160),
    contact_person_phone varchar(60),
    contact_person_email varchar(160),
    onboarding_status varchar(40) not null,
    approval_status varchar(40) not null,
    lifecycle_status varchar(40) not null,
    status varchar(40) not null,
    approved_at timestamp,
    approved_by bigint,
    rejection_reason varchar(500),
    suspension_reason varchar(500),
    created_at timestamp,
    updated_at timestamp,
    constraint fk_vendors_company foreign key (company_id) references companies(id)
);

insert into companies (company_code, company_name, company_type, email, phone, contact_person_name, status, created_at, updated_at)
select 'COMP-GDAL', 'Green Delta Agro Ltd', 'BUYER', 'buyer@example.com', '+8801700000001', 'Admin Buyer', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from companies where company_code = 'COMP-GDAL');

insert into companies (company_code, company_name, company_type, email, phone, contact_person_name, status, created_at, updated_at)
select 'COMP-NFT', 'North Field Traders', 'BUYER', 'procurement@example.com', '+8801700000002', 'Procurement Manager', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from companies where company_code = 'COMP-NFT');

insert into categories (category_code, name, slug, description, sort_order, approval_status, status, created_at, updated_at)
select 'CAT-SEEDS', 'Seeds', 'seeds', 'Seed and planting material', 1, 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from categories where category_code = 'CAT-SEEDS');

insert into categories (category_code, name, slug, description, sort_order, approval_status, status, created_at, updated_at)
select 'CAT-FERTILIZERS', 'Fertilizers', 'fertilizers', 'Crop nutrition and soil inputs', 2, 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from categories where category_code = 'CAT-FERTILIZERS');

insert into categories (category_code, name, slug, description, sort_order, approval_status, status, created_at, updated_at)
select 'CAT-CROP-PROTECTION', 'Crop Protection', 'crop-protection', 'Pest and disease management inputs', 3, 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from categories where category_code = 'CAT-CROP-PROTECTION');

insert into subcategories (subcategory_code, category_id, name, slug, description, sort_order, approval_status, status, created_at, updated_at)
select 'SUB-HYBRID-SEEDS', c.id, 'Hybrid Seeds', 'hybrid-seeds', 'Hybrid seed products', 1, 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
from categories c where c.category_code = 'CAT-SEEDS'
and not exists (select 1 from subcategories where subcategory_code = 'SUB-HYBRID-SEEDS');

insert into subcategories (subcategory_code, category_id, name, slug, description, sort_order, approval_status, status, created_at, updated_at)
select 'SUB-ORGANIC-FERTILIZER', c.id, 'Organic Fertilizer', 'organic-fertilizer', 'Organic crop nutrition inputs', 2, 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
from categories c where c.category_code = 'CAT-FERTILIZERS'
and not exists (select 1 from subcategories where subcategory_code = 'SUB-ORGANIC-FERTILIZER');

insert into subcategories (subcategory_code, category_id, name, slug, description, sort_order, approval_status, status, created_at, updated_at)
select 'SUB-BIO-PESTICIDE', c.id, 'Bio Pesticide', 'bio-pesticide', 'Bio pest management inputs', 3, 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
from categories c where c.category_code = 'CAT-CROP-PROTECTION'
and not exists (select 1 from subcategories where subcategory_code = 'SUB-BIO-PESTICIDE');

insert into brands (brand_code, name, slug, description, approval_status, status, created_at, updated_at)
select 'BR-KS-SELECT', 'KrishiSheba Select', 'krishisheba-select', 'KrishiSheba marketplace selected brand', 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from brands where brand_code = 'BR-KS-SELECT');

insert into brands (brand_code, name, slug, description, approval_status, status, created_at, updated_at)
select 'BR-AGROPRO', 'AgroPro', 'agropro', 'Agro input supplier brand', 'APPROVED', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from brands where brand_code = 'BR-AGROPRO');

insert into units (unit_code, name, short_name, status, created_at, updated_at)
select 'KG', 'Kilogram', 'kg', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from units where unit_code = 'KG');

insert into units (unit_code, name, short_name, status, created_at, updated_at)
select 'LTR', 'Liter', 'L', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from units where unit_code = 'LTR');

insert into units (unit_code, name, short_name, status, created_at, updated_at)
select 'PCS', 'Piece', 'pcs', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from units where unit_code = 'PCS');

insert into product_attributes (attribute_code, name, input_type, description, status, created_at, updated_at)
select 'ATTR-PACK-SIZE', 'Pack Size', 'SELECT', 'Pack size selector', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from product_attributes where attribute_code = 'ATTR-PACK-SIZE');

insert into product_attributes (attribute_code, name, input_type, description, status, created_at, updated_at)
select 'ATTR-CROP-TYPE', 'Crop Type', 'TEXT', 'Target crop type', 'ACTIVE', current_timestamp, current_timestamp
where not exists (select 1 from product_attributes where attribute_code = 'ATTR-CROP-TYPE');

insert into product_attribute_values (attribute_value_code, attribute_id, value, sort_order, status, created_at, updated_at)
select 'ATTRVAL-PACK-1KG', a.id, '1 kg', 1, 'ACTIVE', current_timestamp, current_timestamp
from product_attributes a where a.attribute_code = 'ATTR-PACK-SIZE'
and not exists (select 1 from product_attribute_values where attribute_value_code = 'ATTRVAL-PACK-1KG');

insert into product_attribute_values (attribute_value_code, attribute_id, value, sort_order, status, created_at, updated_at)
select 'ATTRVAL-PACK-5KG', a.id, '5 kg', 2, 'ACTIVE', current_timestamp, current_timestamp
from product_attributes a where a.attribute_code = 'ATTR-PACK-SIZE'
and not exists (select 1 from product_attribute_values where attribute_value_code = 'ATTRVAL-PACK-5KG');

insert into vendors (vendor_code, company_id, vendor_name, vendor_type, contact_person_name, contact_person_phone, contact_person_email, onboarding_status, approval_status, lifecycle_status, status, approved_at, created_at, updated_at)
select 'VEN-ASH', c.id, 'Agro Supply Hub', 'SUPPLIER', 'Vendor Admin', '+8801700000010', 'vendor@example.com', 'APPROVED', 'APPROVED', 'ACTIVE', 'ACTIVE', current_timestamp, current_timestamp, current_timestamp
from companies c where c.company_code = 'COMP-GDAL'
and not exists (select 1 from vendors where vendor_code = 'VEN-ASH');

create index idx_companies_type on companies(company_type);
create index idx_vendors_approval_status on vendors(approval_status);
create index idx_vendors_lifecycle_status on vendors(lifecycle_status);
create index idx_subcategories_category_id on subcategories(category_id);
create index idx_product_attribute_values_attribute_id on product_attribute_values(attribute_id);
