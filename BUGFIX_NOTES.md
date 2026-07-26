# Fix typo in database.ts
There's a typo on line 12: `poll` should be `pool`

The file backend/src/config/database.ts has:
```typescript
poll.on('error', (err) => {
```

Should be:
```typescript
pool.on('error', (err) => {
```
