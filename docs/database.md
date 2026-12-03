# Database

We use PostgreSQL, provided by Nais in our live environments. Locally you can set up your own Postgres db in one of many ways - install PostgreSQL [from either the website](https://www.postgresql.org/download/), Homebrew or your package manager of choice. If you are on a mac, postgres.app is recommended and makes setup very easy and quick.

## Prisma

We use Prisma both as our ORM and as our schema migration tool in this project. We strongly recommend reading [this article](https://www.prisma.io/docs/prisma-orm/quickstart/postgresql) before touching the schema if you have not used Prisma before.

In short though, Prisma handles schema changes with Migrations, which are incremental change sets applied to the database. Applied migrations are recorded in the database. Migrations are generated with the Prisma CLI, checked into the codebase and _never_ changed after merging. After having made changes to your schema, you can push these changes to your local db with `pnpm --filter backend exec prisma db push`. Note that this does not update your migrations, but you can do this as many times as you like until the desired state is achieved. (sidenote: this may cause data loss locally)

### Migrations

When you are happy with your updated schema, you can run `pnpm --filter backend exec prisma migrate dev --name name-of-changeset`. This applies previous changes in schema, generates a new migration with the supplied name, applies all unapplied migrations and triggers generation of a new Prisma Client. In rare occations the migration sql have to be updated manually, but this is in _very rare occations_ and be careful if not using the provided code.

There are many fun pitfalls and ways of messing up both your local db and production data using prisma, so educate yourself, make sure you know what you are doing, and be ready to roll back changes. Locally you can typically run `pnpm --filter backend exec prisma migrate reset` and then `pnpm run seed` to bring your local database back to a working state.

To execute new migrations (locally or in running instances) run:
```
pnpm --filter backend exec prisma migrate
```

### Local development 

For local development database url is provided in a file named ".env" located in the root directory of the project. See example in [.env.example](../.env.example) in root folder.

### Deployment migrations

The test, production release, and production branch workflows run migrations before deploying the application. They use the [migration action](../.github/actions/migrate/action.yml) and [Nais Job manifest](../.nais/migrate.yaml) with the exact application image.

Each workflow attempt creates a one-off Job named `ssbno-statreg-migrate-<run_id>-<run_attempt>`. The Job explicitly invokes the container entrypoint to configure the Nais PostgreSQL TLS credentials, then runs `pnpm run db:deploy` with the database's `admin` role. It does not need the application's login secrets or external API access.

Nais reports Job deployment success when the run is created, not when it finishes. The action therefore checks that specific Job's run until it succeeds. A failed migration, monitoring error, or timeout fails the workflow and prevents application rollout. The migration has a 10-minute execution deadline and no automatic retries; completed Jobs and their Nais resources expire after 24 hours.

Application container starts and restarts only run `pnpm run start`; they no longer run migrations. Do not deploy the application manifest directly when migrations are pending. Existing application replicas remain running during migrations, so schema changes must remain compatible with the previous application version. Rolling back an image does not roll back database migrations.

To inspect an unsuccessful migration, substitute its workflow run ID, attempt, and environment:

```bash
nais job run list ssbno-statreg-migrate-<run_id>-<run_attempt> --team ssbno --environment <test|prod>
nais job log ssbno-statreg-migrate-<run_id>-<run_attempt> --team ssbno --environment <test|prod>
```

After resolving the cause, re-run the workflow. A new attempt creates a new Job; Prisma skips migrations already applied. Failed migrations may require Prisma's documented recovery procedure before retrying.

### Audit logging

We need to keep an audit trail of all creations and alterations on most of our data tables. We need to register who made the changes, when and what was changed. This is done with Prisma middleware, which interrupts each create, update and delete action.

## Nais database management

We use [Nais Postgres](https://docs.ssb.cloud.nais.io/persistence/postgres/) in this project.

### Self-Service Backup

Restoring to a previously backed-up database copy is a self service feature in Nais. It is [described and detailed in the Nais Postgres documentation](https://docs.ssb.cloud.nais.io/persistence/postgres/how-to/restore-point-in-time/), with examples and a [complete CLI overview](https://cli.nais.io/nais_postgres.html). Follow the Nais instruction to perform a restore. The process is, in short, to specify a database, environment and a timestamp, and a clone of the database will be created which you can switch the application spec over to. The process is non-destructive and relatively quick. In addition to the continuous timeline snapshots, daily snapshots of the database are created as well.

### Neat tricks

Nais CLI is interactive. This means, as long as you are logged in with `nais login` you only need to run `nais postgres clone --at "2026-11-20 12:45"` and the Nais-CLI will prompt you to specify which database in which environment you want to clone, and how to name the new database. Many other Nais CLI features are interactive in a similar fashion.
