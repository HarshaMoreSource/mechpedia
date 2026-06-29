const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const pool = require("../db/connection");

const router = express.Router();

router.get("/", async function (req, res) {
    try {
        const result = await pool.query("SELECT * FROM vehicles ORDER BY id ASC");
        res.json(result.rows);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});

router.get("/:id", async function (req, res) {
    try {
        const vehicleId = Number(req.params.id);

        const result = await pool.query(
            "SELECT * FROM vehicles WHERE id = $1",
            [vehicleId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Vehicle not found"
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});

router.post("/", authMiddleware, async function (req, res) {
    try {
        const name = req.body.name;
        const country = req.body.country;
        const type = req.body.type;
        const category = req.body.category;
        const era = req.body.era;
        const year = req.body.year;
        const description = req.body.description;

        if (!name || !country || !type || !category || !era || !year || !description) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const result = await pool.query(
            `INSERT INTO vehicles (name, country, type, category, era, year, description)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             RETURNING *`,
            [name, country, type, category, era, year, description]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});

router.put("/:id", authMiddleware, async function (req, res) {
    try {
        const vehicleId = Number(req.params.id);

        const name = req.body.name;
        const country = req.body.country;
        const type = req.body.type;
        const category = req.body.category;
        const era = req.body.era;
        const year = req.body.year;
        const description = req.body.description;

        if (!name || !country || !type || !category || !era || !year || !description) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const result = await pool.query(
            `UPDATE vehicles
             SET name = $1,
                 country = $2,
                 type = $3,
                 category = $4,
                 era = $5,
                 year = $6,
                 description = $7
             WHERE id = $8
             RETURNING *`,
            [name, country, type, category, era, year, description, vehicleId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Vehicle not found"
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});

router.delete("/:id", authMiddleware, async function (req, res) {
    try {
        const vehicleId = Number(req.params.id);

        const result = await pool.query(
            "DELETE FROM vehicles WHERE id = $1 RETURNING *",
            [vehicleId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Vehicle not found"
            });
        }

        res.json({
            message: "Vehicle deleted successfully",
            vehicle: result.rows[0]
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});

module.exports = router;