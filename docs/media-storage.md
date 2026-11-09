# Media storage

Payload Media uploads use `@payloadcms/storage-s3`, pinned to the same version as Payload. Set all four server-side environment variables:

```dotenv
S3_ACCESS_KEY_ID=your-access-key
S3_SECRET_ACCESS_KEY=your-secret-key
S3_REGION=ap-southeast-2
S3_BUCKET=pin-point-communications
```

Restart the application after changing these values. If every S3 variable is empty, uploads use the existing local storage directory. A partially configured environment fails at startup with the names of the missing variables.

New uploads, generated image sizes, and media deletions go through S3. Files are served through Payload's existing `/api/media/file/...` routes, preserving collection access control without requiring a public bucket or browser credentials. Local media uploaded before this configuration is not migrated automatically. The static website assets in `public/brand` remain part of the application.

The bucket credentials need object read, write and delete permissions for media operations. Browser-direct uploads are not enabled, so bucket CORS changes are unnecessary for this setup.

Verified against the configured bucket by creating a uniquely named temporary Media document, uploading its file, reading the exact content from S3, and deleting the document and object through Payload.

Adapter reference: https://payloadcms.com/docs/upload/storage-adapters#s3-storage
