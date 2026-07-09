create table if not exists buyers (
    id bigint auto_increment primary key,
    buyer_code varchar(80) not null unique,
    buyer_name varchar(180) not null,
    buyer_type varchar(40) not null,
    contact_person varchar(160) not null,
    phone varchar(60) not null,
    email varchar(160),
    address varchar(500),
    district varchar(80),
    division varchar(80),
    trade_license_no varchar(120),
    tin_no varchar(120),
    status varchar(40) not null,
    created_at timestamp,
    updated_at timestamp,
    constraint uk_buyer_email unique (email)
);

create index idx_buyers_status on buyers(status);
create index idx_buyers_buyer_type on buyers(buyer_type);
create index idx_buyers_division on buyers(division);
create index idx_buyers_district on buyers(district);
