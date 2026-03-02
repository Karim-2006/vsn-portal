import crypto from 'crypto';
export const generateSecurePassword = (length = 12) => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const allChars = uppercase + lowercase + numbers + special;
    // Ensure at least one of each required type
    const password = [
        uppercase[crypto.randomInt(uppercase.length)],
        lowercase[crypto.randomInt(lowercase.length)],
        numbers[crypto.randomInt(numbers.length)],
        special[crypto.randomInt(special.length)],
    ];
    // Fill the rest
    for (let i = password.length; i < length; i++) {
        password.push(allChars[crypto.randomInt(allChars.length)]);
    }
    // Shuffle the password
    return password
        .sort(() => 0.5 - Math.random())
        .join('');
};
