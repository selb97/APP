-- migrate:up
CREATE TABLE core.sessions (
    sid     varchar      NOT NULL PRIMARY KEY,
    sess    json         NOT NULL,
    expire  timestamp(6) NOT NULL
);
CREATE INDEX sessions_expire_idx ON core.sessions (expire);

-- migrate:down
DROP TABLE core.sessions;