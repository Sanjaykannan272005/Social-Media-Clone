class CryptoUtils {
    constructor() {
        this.keyPair = null;
        this.publicKeys = new Map();
    }

    async init() {
        try {
            // Generate key pair if not exists
            if (!this.keyPair) {
                this.keyPair = await window.crypto.subtle.generateKey(
                    {
                        name: "RSA-OAEP",
                        modulusLength: 2048,
                        publicExponent: new Uint8Array([1, 0, 1]),
                        hash: "SHA-256",
                    },
                    true,
                    ["encrypt", "decrypt"]
                );

                // Store public key on server
                const publicKeyJwk = await window.crypto.subtle.exportKey("jwk", this.keyPair.publicKey);
                await this.storePublicKey(JSON.stringify(publicKeyJwk));
            }
        } catch (error) {
            console.error('Crypto initialization failed:', error);
        }
    }

    async storePublicKey(publicKeyJwk) {
        try {
            await fetch('/api/keys/public-key', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ public_key: publicKeyJwk })
            });
        } catch (error) {
            console.error('Failed to store public key:', error);
        }
    }

    async getPublicKey(userId) {
        if (this.publicKeys.has(userId)) {
            return this.publicKeys.get(userId);
        }

        try {
            const response = await fetch(`/api/keys/public-key/${userId}`);
            if (response.ok) {
                const data = await response.json();
                const publicKeyJwk = JSON.parse(data.public_key);
                const publicKey = await window.crypto.subtle.importKey(
                    "jwk",
                    publicKeyJwk,
                    { name: "RSA-OAEP", hash: "SHA-256" },
                    false,
                    ["encrypt"]
                );
                this.publicKeys.set(userId, publicKey);
                return publicKey;
            }
        } catch (error) {
            console.error('Failed to get public key:', error);
        }
        return null;
    }

    async encryptMessage(message, recipientId) {
        try {
            const publicKey = await this.getPublicKey(recipientId);
            if (!publicKey) return null;

            const encoder = new TextEncoder();
            const data = encoder.encode(message);
            
            const encrypted = await window.crypto.subtle.encrypt(
                { name: "RSA-OAEP" },
                publicKey,
                data
            );

            return btoa(String.fromCharCode(...new Uint8Array(encrypted)));
        } catch (error) {
            console.error('Encryption failed:', error);
            return null;
        }
    }

    async decryptMessage(encryptedMessage) {
        try {
            if (!this.keyPair) return null;

            const encryptedData = new Uint8Array(
                atob(encryptedMessage).split('').map(char => char.charCodeAt(0))
            );

            const decrypted = await window.crypto.subtle.decrypt(
                { name: "RSA-OAEP" },
                this.keyPair.privateKey,
                encryptedData
            );

            const decoder = new TextDecoder();
            return decoder.decode(decrypted);
        } catch (error) {
            console.error('Decryption failed:', error);
            return null;
        }
    }
}

window.CryptoUtils = new CryptoUtils();