create table catalog_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table company_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table vendor_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table product_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table inventory_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table cart_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table quotation_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table order_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table invoice_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table payment_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table shipment_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create table workflow_records (
    id bigint auto_increment primary key,
    record_type varchar(100) not null,
    data_json clob not null,
    created_at timestamp,
    updated_at timestamp
);

create index idx_catalog_records_type on catalog_records(record_type);
create index idx_company_records_type on company_records(record_type);
create index idx_vendor_records_type on vendor_records(record_type);
create index idx_product_records_type on product_records(record_type);
create index idx_inventory_records_type on inventory_records(record_type);
create index idx_cart_records_type on cart_records(record_type);
create index idx_quotation_records_type on quotation_records(record_type);
create index idx_order_records_type on order_records(record_type);
create index idx_invoice_records_type on invoice_records(record_type);
create index idx_payment_records_type on payment_records(record_type);
create index idx_shipment_records_type on shipment_records(record_type);
create index idx_workflow_records_type on workflow_records(record_type);
