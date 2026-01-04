/**
 * Standard Response Helpers
 * Lokasi: src/utils/response.js
 */

function ok(res, data, message = "ok") {
    return res.status(200).json({ success: true, message, data });
}

function created(res, data, message = "created") {
    return res.status(201).json({ success: true, message, data });
}

// Fungsi ini penting karena dipanggil oleh controller/middleware tertentu
function successResponse(res, data, message = "success", status = 200) {
    return res.status(status).json({ success: true, message, data });
}

function errorResponse(res, message = "error", status = 500, extra = {}) {
    return res.status(status).json({
        success: false,
        message,
        ...extra
    });
}

module.exports = { ok, created, successResponse, errorResponse };