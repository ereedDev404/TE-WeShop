BEGIN TRANSACTION;

DROP TABLE IF EXISTS users;

CREATE TABLE users (
	user_id SERIAL,
	username varchar(50) NOT NULL UNIQUE,
	password_hash varchar(200) NOT NULL,
	role varchar(50) NOT NULL,
	CONSTRAINT PK_user PRIMARY KEY (user_id)
);

CREATE TABLE group_table (
    group_id SERIAL PRIMARY KEY,
    group_name VARCHAR(100) NOT NULL,
    invite_code VARCHAR(50) UNIQUE NOT NULL,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    CONSTRAINT fk_group_created_by FOREIGN KEY (created_by) REFERENCES users(user_id)
);

CREATE TABLE shopping_list (
    list_id SERIAL PRIMARY KEY,
    group_id INT NOT NULL,
    list_name VARCHAR(100) NOT NULL,
    retailer VARCHAR(100),
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    claimed_by INT NOT NULL,
    claimed_at TIMESTAMP,
    CONSTRAINT fk_list_group FOREIGN KEY (group_id) REFERENCES group_table(group_id) ON DELETE CASCADE,
    CONSTRAINT fk_list_created_by FOREIGN KEY (created_by) REFERENCES users(user_id),
    CONSTRAINT fk_list_claimed_by FOREIGN KEY (claimed_by) REFERENCES users(user_id)
);

CREATE TABLE list_item (
    item_id SERIAL PRIMARY KEY,
    list_id INT NOT NULLm
    item_name VARCHAR(150) NOT NULL,
    quantity INT DEFAULT 1,
    checked BOOLEAN DEFAULT FALSE,
    added_by INT NOT NULL,
    added_at TIMESTAMP DEFAULT NOW(),
    last_modified_by INT,
    last_modified_at TIMESTAMP,
    CONSTRAINT fk_item_list FOREIGN KEY (list_id) REFERENCES shopping_list(list_id) ON DELETE CASCADE,
    CONSTRAINT fk_item_added_by FOREIGN KEY (added_by) REFERENCES users(user_id),
    CONSTRAINT fk_item_modified_by FOREIGN KEY (last_modified_by) REFERENCES users(user_id)
);

COMMIT TRANSACTION;
