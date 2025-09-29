const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const{isLoggedIn, isOwner, validateListing} = require("../middleware.js");

const listingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

router 
.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,
    
    upload.single("listing[image][url]"),
    wrapAsync(listingController.createListing)
);
// new route
router.get("/new" , isLoggedIn,listingController.renderNewForm);

router
.route("/:id")
.get( wrapAsync(listingController.showListing))
.put(isOwner, upload.single("listing[image][url]"),validateListing,isLoggedIn, wrapAsync(listingController.updateListing))
.delete(isOwner,isLoggedIn,wrapAsync(listingController.destroyListing)
);

// edit route
router.get("/:id/edit",isOwner,isLoggedIn,wrapAsync(listingController.randerEditForm)
);

module.exports = router;