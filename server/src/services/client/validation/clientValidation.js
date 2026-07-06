import { isValidClientRole } from "../../../shared/constants/roles.js";

/**
 * Validation schemas for the Client module.
 */
export const createClientSchema = {
    name: {
        required: true,
        minLength: 2
    },
    email: {
        required: true,
    }
};

export const updateClientSchema = {
    custom: (value, body) => {
        if (!body.name && !body.email && !body.description && !body.website) {
            return 'At least one field (name, email, description, website) must be provided for update';
        }
        return null;
    }
};

export const createClientUserSchema = {
    username: {
        required: true,
    },
    email: {
        required: true,
    },
    password: {
        required: true,
        minLength: 6
    },
    role: {
        required: false,
        custom: (value) => {
            if (!value) return null;
            return isValidClientRole(value) ? null : 'Invalid client role';
        }
    },
};

export const updateClientUserSchema = {
    custom: (value, body) => {
        if (!body.role && !body.email) {
            return 'At least one field (role, email) must be provided for update';
        }
        if (body.role && !isValidClientRole(body.role)) {
            return 'Invalid client role';
        }
        return null;
    }
};

export const createApiKeySchema = {
    name: {
        required: true,
    },
    environment: {
        required: false,
        custom: (value) => {
            if (!value) return null;
            return ['production', 'staging', 'development', 'testing'].includes(value) ? null : 'Invalid environment';
        }
    }
};

export const updateClientSettingsSchema = {
    custom: (value, body) => {
        if (body.dataRetentionDays && (body.dataRetentionDays < 7 || body.dataRetentionDays > 365)) {
            return 'Data retention days must be between 7 and 365';
        }
        return null;
    }
};
