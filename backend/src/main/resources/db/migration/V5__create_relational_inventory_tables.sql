create table if not exists warehouses (
    id bigint auto_increment primary key,
    warehouse_code varchar(80) not null unique,
    company_id bigint,
    warehouse_name varchar(180) not null,
    location varchar(500),
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_warehouses_company foreign key (company_id) references companies(id)
);

create table if not exists inventory_levels (
    id bigint auto_increment primary key,
    product_id bigint,
    product_variant_id bigint,
    warehouse_id bigint,
    available_qty int not null,
    reserved_qty int not null,
    damaged_qty int not null,
    reorder_level int not null,
    lifecycle_status varchar(40) not null,
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint fk_inventory_levels_product foreign key (product_id) references products(id),
    constraint fk_inventory_levels_variant foreign key (product_variant_id) references product_variants(id),
    constraint fk_inventory_levels_warehouse foreign key (warehouse_id) references warehouses(id)
);

create table if not exists inventory_transactions (
    id bigint auto_increment primary key,
    transaction_code varchar(80) unique,
    product_id bigint,
    product_variant_id bigint,
    warehouse_id bigint,
    transaction_type varchar(40) not null,
    reference_type varchar(80),
    reference_id varchar(120),
    quantity_change int not null,
    before_quantity int not null,
    after_quantity int not null,
    notes varchar(500),
    created_at timestamp,
    updated_at timestamp,
    constraint fk_inventory_transactions_product foreign key (product_id) references products(id),
    constraint fk_inventory_transactions_variant foreign key (product_variant_id) references product_variants(id),
    constraint fk_inventory_transactions_warehouse foreign key (warehouse_id) references warehouses(id)
);

create index idx_warehouses_company_id on warehouses(company_id);
create index idx_inventory_levels_warehouse_id on inventory_levels(warehouse_id);
create index idx_inventory_levels_product_variant_id on inventory_levels(product_variant_id);
create index idx_inventory_transactions_warehouse_id on inventory_transactions(warehouse_id);
create index idx_inventory_transactions_product_variant_id on inventory_transactions(product_variant_id);

insert into warehouses (warehouse_code, company_id, warehouse_name, location, status, created_at, updated_at)
select 'WH-DHK-01', c.id, 'Dhaka Central Warehouse', 'Dhaka', 'ACTIVE', current_timestamp, current_timestamp
from companies c where c.company_code = 'COMP-GDAL'
and not exists (select 1 from warehouses where warehouse_code = 'WH-DHK-01');

insert into warehouses (warehouse_code, company_id, warehouse_name, location, status, created_at, updated_at)
select 'WH-CTG-01', c.id, 'Chattogram Regional Warehouse', 'Chattogram', 'ACTIVE', current_timestamp, current_timestamp
from companies c where c.company_code = 'COMP-NFT'
and not exists (select 1 from warehouses where warehouse_code = 'WH-CTG-01');
