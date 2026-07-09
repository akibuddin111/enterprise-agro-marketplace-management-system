create table if not exists products (
    id bigint auto_increment primary key,
    product_code varchar(80) not null unique,
    vendor_id bigint,
    category_id bigint,
    subcategory_id bigint,
    brand_id bigint,
    unit_id bigint,
    name varchar(180) not null,
    slug varchar(180),
    short_description varchar(500),
    full_description text,
    sku varchar(120),
    barcode varchar(120),
    country_of_origin varchar(120),
    min_order_quantity decimal(19,2),
    max_order_quantity decimal(19,2),
    tax_rate decimal(19,2),
    approval_status varchar(40) not null,
    workflow_status varchar(40) not null,
    publish_status varchar(40),
    lifecycle_status varchar(40) not null,
    status varchar(40) not null,
    approved_at timestamp,
    approved_by bigint,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_products_vendor foreign key (vendor_id) references vendors(id),
    constraint fk_products_category foreign key (category_id) references categories(id),
    constraint fk_products_subcategory foreign key (subcategory_id) references subcategories(id),
    constraint fk_products_brand foreign key (brand_id) references brands(id),
    constraint fk_products_unit foreign key (unit_id) references units(id)
);

create table if not exists product_variants (
    id bigint auto_increment primary key,
    variant_code varchar(80) not null unique,
    product_id bigint,
    variant_name varchar(180),
    sku varchar(120),
    barcode varchar(120),
    unit_price decimal(19,2),
    compare_price decimal(19,2),
    cost_price decimal(19,2),
    weight decimal(19,2),
    pack_size varchar(80),
    min_order_quantity decimal(19,2),
    stock_quantity decimal(19,2),
    approval_status varchar(40) not null,
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_product_variants_product foreign key (product_id) references products(id)
);

create table if not exists product_media (
    id bigint auto_increment primary key,
    product_id bigint,
    variant_id bigint,
    media_type varchar(40) not null,
    file_url varchar(500) not null,
    is_primary bit,
    sort_order int,
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_product_media_product foreign key (product_id) references products(id),
    constraint fk_product_media_variant foreign key (variant_id) references product_variants(id)
);

create table if not exists product_variant_attributes (
    id bigint auto_increment primary key,
    product_variant_id bigint,
    attribute_id bigint,
    attribute_value_id bigint,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_product_variant_attributes_variant foreign key (product_variant_id) references product_variants(id),
    constraint fk_product_variant_attributes_attribute foreign key (attribute_id) references product_attributes(id),
    constraint fk_product_variant_attributes_value foreign key (attribute_value_id) references product_attribute_values(id)
);

create index idx_products_vendor_id on products(vendor_id);
create index idx_products_category_id on products(category_id);
create index idx_products_approval_status on products(approval_status);
create index idx_products_lifecycle_status on products(lifecycle_status);
create index idx_product_variants_product_id on product_variants(product_id);
create index idx_product_media_product_id on product_media(product_id);
create index idx_product_variant_attributes_variant_id on product_variant_attributes(product_variant_id);
