import BaseRepository from "./BaseRepository.js";
import User from "../../../shared/models/User.js"
import logger from "../../../shared/config/logger.js"

/**
 * MongoDB implementation of the UserRepository.
 * This class provides methods to interact with the User collection in MongoDB.
 */
class MongoUserRepository extends BaseRepository {
    constructor() {
        super(User)
    }


    /**
     * Creates a new user in the database.
     * @param {Object} userData - The data of the user to be created.
     * @returns {Promise<Object>} - Returns the created user object.
     */
    async create(userData) {
        try {
            let data = { ...userData }
            if (data.role === "super_admin" && !data.permissions) {
                data.permissions = {
                    canCreateApiKeys: true,
                    canManageUsers: true,
                    canViewAnalytics: true,
                    canExportData: true,
                }
            }

            const user = new this.model(data);
            await user.save();

            logger.info("User created", { username: user.username });
            return user
        } catch (error) {
            logger.error("Error creating user", error)
            throw error;
        }
    }

    /**
     * Finds a user by their ID.
     * @param {string} userId - The ID of the user.
     * @returns {Promise<Object>} - Returns the user object if found.
     */
    async findById(userId) {
        try {
            const user = await this.model.findById(userId)
            return user
        } catch (error) {
            logger.error("Error finding user by id", error)
            throw error;
        }
    }

    /**
     * Finds a user by their username.
     * @param {string} username - The username of the user.
     * @returns {Promise<Object>} - Returns the user object if found.
     */
    async findByUsername(username) {
        try {
            const user = await this.model.findOne({ username })
            return user
        } catch (error) {
            logger.error("Error finding user by username", error)
            throw error;
        }
    }

    /**
     * Finds a user by their email.
     * @param {string} email - The email of the user.
     * @returns {Promise<Object>} - Returns the user object if found.
     */
    async findByEmail(email) {
        try {
            const user = await this.model.findOne({ email })
            return user
        } catch (error) {
            logger.error("Error finding user by email", error)
            throw error;
        }
    }

    /**
     * Finds all active users.
     * @returns {Promise<Array>} - Returns an array of active user objects.
     */
    async findAll() {
        try {
            const user = await this.model.find({ isActive: true }).select("-password")
            return user
        } catch (error) {
            logger.error("Error finding user by email", error)
            throw error;
        }
    }

    /**
     * Finds all active users belonging to a specific client.
     * @param {string} clientId - The client ID to filter users by.
     * @returns {Promise<Array>} - Returns an array of user objects.
     */
    async findByClientId(clientId) {
        try {
            const users = await this.model.find({ clientId, isActive: true }).select("-password")
            return users
        } catch (error) {
            logger.error("Error finding users by clientId", error)
            throw error;
        }
    }

    /**
     * Update user by ID
     * @param {string} userId
     * @param {Object} updateData
     * @returns {Promise<Object|null>}
     */
    async updateById(userId, updateData) {
        try {
            const user = await this.model.findByIdAndUpdate(
                userId,
                { $set: updateData },
                { new: true, runValidators: true }
            ).select('-password');
            return user;
        } catch (error) {
            logger.error('Error updating user in db by id', error);
            throw error;
        }
    }

    /**
     * Soft delete a user by ID
     * @param {string} userId
     * @returns {Promise<Object|null>}
     */
    async deactivateById(userId) {
        try {
            const user = await this.model.findByIdAndUpdate(
                userId,
                { $set: { isActive: false } },
                { new: true }
            ).select('-password');
            return user;
        } catch (error) {
            logger.error('Error deactivating user in db by id', error);
            throw error;
        }
    }
}

export default new MongoUserRepository()