create table if not exists carts (
    id bigint auto_increment primary key,
    cart_code varchar(80) not null unique,
    company_id bigint,
    user_id bigint,
    user_name varchar(160),
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_carts_company foreign key (company_id) references companies(id)
);

create table if not exists cart_items (
    id bigint auto_increment primary key,
    cart_id bigint,
    product_id bigint,
    product_variant_id bigint,
    quantity int not null,
    unit_price decimal(19,2),
    discount_amount decimal(19,2),
    tax_amount decimal(19,2),
    line_total decimal(19,2),
    created_at timestamp,
    updated_at timestamp,
    constraint fk_cart_items_cart foreign key (cart_id) references carts(id),
    constraint fk_cart_items_product foreign key (product_id) references products(id),
    constraint fk_cart_items_variant foreign key (product_variant_id) references product_variants(id)
);

create index idx_carts_company_id on carts(company_id);
create index idx_cart_items_cart_id on cart_items(cart_id);
create index idx_cart_items_variant_id on cart_items(product_variant_id);
