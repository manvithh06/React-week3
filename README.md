## Polished Signup + Profile Forms

### Setup
1. npm install
2. npm run dev

### Validation rules (Zod)
- Email: required, valid email format
- Password: minimum 8 characters
- Confirm password: must match password
- Name: minimum 2 characters
- Bio: optional, max 160 characters
- Website: optional, must be valid URL if provided

### Controlled vs uncontrolled
React Hook Form uses uncontrolled inputs via `register()`, letting the 
DOM manage input state directly instead of re-rendering on every 
keystroke. Validation runs through Zod schemas via `zodResolver`, 
keeping all rules in one place instead of scattered component logic.
