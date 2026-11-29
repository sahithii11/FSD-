import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();

app.use(cors());
app.use(express.json());

// Morgan middleware
app.use(morgan("dev"));

let patients = [];

// CREATE
app.post("/patients", (req, res) => {
    const patient = req.body;

    patients.push(patient);

    res.status(201).json({
        message: "Patient created successfully",
        patient: patient
    });
});

// READ ALL
app.get("/patients", (req, res) => {
    res.json({
        message: "Patient fetched successfully",
        patients: patients
    });
});

// Route-specific middleware
const patientMiddleware = (req, res, next) => {
    console.log("Patient Route Middleware");
    console.log("Patient ID:", req.params.id);
    next();
};

// READ BY ID
app.get("/patients/:id", patientMiddleware, (req, res) => {
    const id = Number(req.params.id);

    const patient = patients.find(p => p.id === id);

    if (!patient) {
        return res.status(404).json({
            message: "Patient not found"
        });
    }

    res.json({
        message: "Patient fetched successfully",
        patient: patient
    });
});

// UPDATE
app.put("/patients/:id", patientMiddleware, (req, res) => {
    const id = Number(req.params.id);

    const index = patients.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Patient not found"
        });
    }

    patients[index] = {
        id: id,
        ...req.body
    };

    res.json({
        message: "Patient updated successfully",
        patient: patients[index]
    });
});

// DELETE
app.delete("/patients/:id", patientMiddleware, (req, res) => {
    const id = Number(req.params.id);

    const index = patients.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Patient not found"
        });
    }

    const deletedPatient = patients.splice(index, 1);

    res.json({
        message: "Patient deleted successfully",
        patient: deletedPatient[0]
    });
});

app.listen(3000, () => {
    console.log("Patient server running at http://localhost:3000");
});