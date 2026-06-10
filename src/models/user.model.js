import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [50, 'Name must be under 50 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [8, 'Password must be at least 8 characters'],
            select: false, // never returned in queries by default
        },
    },
    {
        timestamps: true, // automatically adds createdAt and updatedAt
    }
);

// Debug: Log when schema validation runs
userSchema.pre('validate', async function () {
    console.log(`   🔵 [User Model] Validation starting for: ${this.email || 'new user'}`);
});

userSchema.post('validate', function (doc) {
    console.log(`   🟢 [User Model] Validation passed for: ${doc.email}`);
});

// Hash password before saving — runs automatically on save
userSchema.pre('save', async function () {
    console.log(`   🔵 [User Model] Pre-save hook triggered for: ${this.email}`);
    if (!this.isModified('password')) {
        console.log(`   🟡 [User Model] Password not modified, skipping hash`);
        return;
    }
    console.log(`   🟡 [User Model] Hashing password...`);
    this.password = await bcrypt.hash(this.password, 12);
    console.log(`   🟢 [User Model] Password hashed successfully`);
});

// Instance method — available on every user document
userSchema.methods.comparePassword = async function (candidatePassword) {
    console.log(`   🔵 [User Model] Comparing password for: ${this.email}`);
    const result = await bcrypt.compare(candidatePassword, this.password);
    console.log(`   🟢 [User Model] Password match: ${result}`);
    return result;
};

const User = mongoose.model('User', userSchema);
export default User;