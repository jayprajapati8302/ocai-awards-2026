# Database schema

`User`: profile, bcrypt password, role and active state. `Award`: title, slug, criteria and active state. `Nomination`: generated ID, user/award refs, nominee details, guardian details, review state. `Counter` provides atomic nomination sequences. Nomination has unique `(nominatedBy, award, email)`, status/award/user/date indexes and a text search index.
