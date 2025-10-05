const express = require('express')
const router = express.Router({ mergeParams: true }) // mergeParams to access parent route params
const {
    chatUrl,
} = require('../controllers/urlController')

// add pagination here
router.post('/', chatUrl)

module.exports = router;