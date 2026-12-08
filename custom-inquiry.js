/* ---------- HELPERS START ---------- */
    /* ---------- General Helpers Start ---------- */
        const $ = (selector, parent = document) =>
            parent.querySelector(selector);

        const $$ = (selector, parent = document) =>
            [...parent.querySelectorAll(selector)];
    /* ---------- General Helpers End ---------- */
    

    /* ---------- Preferred Contact Method Elements Start ---------- */
        const preferredContact = $("#preferredContact");
        const contactMethodHint = $("#contactMethodHint");
    /* ---------- Preferred Contact Method Elemets End ---------- */


    /* ---------- Event Details Elements Start ---------- */
        const eventDate = $("#eventDate");
        const leadTimeMessage = $("#leadTimeMessage");

        const fulfillmentMethod = $("#fulfillmentMethod");
        const deliveryAddressField = $("#deliveryAddressField");
        const deliveryAddress = $("#deliveryAddress");
    /* ---------- Event Details Elements End ---------- */


    /* ---------- Cake Elements Start ---------- */
        /* ---------- Cake Size and Tiers Start ---------- */
            const cakeSize = $("#cakeSize");
            const cakeTiers = $("#cakeTiers");
        /* ---------- Cake Size and Tiers End ---------- */

        /* ---------- Cake Budget Elements Start ---------- */
            const cakeBudget = $("#cakeBudget");
        /* ---------- Cake Budget Elements End ---------- */

        /* ---------- Cake Shape and Custom Shape Start ---------- */
            const cakeShape = $("#cakeShape");
            const customShapeField = $("#customShapeField");
            const customCakeShape = $("#customCakeShape");
        /* ---------- Cake Shape and Custom Shape End ---------- */

        /* ---------- Cake Frosting and Custom Frosting Start ---------- */
                const frostingType = $("#frostingType");
                const frostingColorField = $("#frostingColorField");
        /* ---------- Cake Frosting and Custom Frosting End ---------- */

        /* ---------- Cake Inscription and Preview Start ---------- */    
            const cakeInscription = $("#cakeInscription");
            const inscriptionPreview = $("#inscriptionPreview");
        /* ---------- Cake Inscription and Preview End ---------- */   

        /* ---------- Cake Decoration and Custom Decoration Start ---------- */    
            const decorationCheckboxes = $$('input[name="cakeDecorations"]');
            const otherDecorationField = $("#otherDecorationField");
            const otherDecorationInput = $("#otherDecoration");
        /* ---------- Cake Decoration and Custom Decoration End ---------- */  

        /* ---------- Cake Pricing Start ---------- */
            const estimatedPrice = $("#estimatedPrice");
            const priceBreakdown = $("#priceBreakdown");
            const baseCakePrice = $("#baseCakePrice");
            const totalCakePrice = $("#totalCakePrice");
        /* ---------- Cake Pricing End ---------- */
    /* ---------- Cake Elements End ---------- */

    /* ---------- Inspiration Photo Elements Start ---------- */    
        const inspirationPhotos = $("#inspirationPhotos");
        const photoUploadMessage = $("#photoUploadMessage");
        const photoCount = $("#photoCount");
        const imagePreview = $("#imagePreview");

        const MAX_PHOTOS = 10;
        const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

        let selectedInspirationPhotos = [];
    /* ---------- Inspiration Photo Elements End ---------- */

    /* ---------- Form Navigation Elements Start ---------- */
        /* ---------- Get the Inquiry Form Start---------- */
            const inquiryForm = $("#customCakeInquiryForm");
        /* ---------- Get the Inquiry Form End---------- */

        /* ---------- Get All Five Steps Start---------- */
            const steps = [
                $("#inquiryStep1"),
                $("#inquiryStep2"),
                $("#inquiryStep3"),
                $("#inquiryStep4"),
                $("#inquiryStep5")
            ];
        /* ---------- Get All Five Steps End---------- */

        /* ---------- Get Progress Indicators Start---------- */
            const progressIndicators = $$(".steps span");
        /* ---------- Get Progress Indicators End---------- */

        /* ---------- Track Current Step Start---------- */
            let currentStep = 0;
        /* ---------- Track Current Step End---------- */
    /* ---------- Form Navigation Elements End ---------- */


    /* ---------- Inquiry Form Elements Start ---------- */
        const printInquiry = $("#printInquiry");
    /* ---------- Inquiry Form Elements End ---------- */

    /* ---------- Submission Elements Start ---------- */
        const submissionMessage = $("#submissionMessage");
    /* ---------- Submission Elements End ---------- */
/* ---------- HELPERS END ---------- */


/* ---------- CONTACT INFORMATION EVENTS START ---------- */
    /* ---------- Contact Change Event Start ---------- */
        preferredContact.addEventListener("change", () => {
            const messages = {
                "Email": "We'll send updates to your provided email address.",
                "Phone Call": "We'll call the phone number you provided.",
                "SMS": "We'll send text updates to your phone number."
            };
            contactMethodHint.textContent =
                messages[preferredContact.value] || "";
            contactMethodHint.hidden = !contactMethodHint.textContent;
        });
    /* ---------- Contact Change Event End ---------- */
/* ---------- CONTACT INFORMATION EVENTS END ---------- */


/* ---------- EVENT DETAILS EVENT START ---------- */
    /* ---------- Lead-Time Warning Event Start ---------- */
        eventDate.addEventListener("change", () => {
            if (!eventDate.value) {
                leadTimeMessage.hidden = true;
                return;
            }
            const selectedDate = new Date(eventDate.value + "T00:00:00");
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const daysUntilEvent = Math.round(
                (selectedDate - today) / (1000 * 60 * 60 * 24)
            );
            if (daysUntilEvent < 3) {
                leadTimeMessage.textContent =
                    "Your event is very soon. Please contact us to confirm availability.";
            } else if (daysUntilEvent < 7) {
                leadTimeMessage.textContent =
                    "Your event is approaching. We recommend confirming your order as soon as possible.";
            } else {
                leadTimeMessage.textContent =
                    "Your event date allows time for preparation. Thank you for planning ahead!";
            }
            leadTimeMessage.hidden = false;
        });
    /* ---------- Lead-Time Warning Event End ---------- */

    /* ---------- Delivery Address Event Start ---------- */
        fulfillmentMethod.addEventListener("change", () => {

        const isDelivery = fulfillmentMethod.value === "Delivery";

        deliveryAddressField.hidden = !isDelivery;
        deliveryAddress.required = isDelivery;

        if (!isDelivery) {
            deliveryAddress.value = "";
        }

        });
    /* ---------- Delivery Address Event End ---------- */    
/* ---------- EVENT DETAILS EVENT END ---------- */


/* ---------- CAKE DETAILS EVENT START ---------- */
    /* ---------- Cake Size and Tiers Listener Start ---------- */
        cakeSize.addEventListener("change", () => {
            updateCakeTiers();
            updateEstimatedPrice();
        });
    /* ---------- Cake Size and Tiers Listener End ---------- */

    /* ---------- Cake Shape Listener Start ---------- */
              cakeShape.addEventListener("change", updateCustomShapeField);
            cakeShape.addEventListener("change", updateInscriptionShape);
    /* ---------- Cake Shape Listener End ---------- */

    /* ---------- Frosting Preference Listener Start ---------- */
        frostingType.addEventListener("change", updateFrostingColorField);
    /* ---------- Frosting Preference Listener End ---------- */

    /* ---------- Cake Inscription Listener Start ---------- */
        cakeInscription.addEventListener("input", () => {
            const message = cakeInscription.value.trim();

            inscriptionPreview.textContent =
                message || "Your message will appear here";
        });
    /* ---------- Cake Inscription Listener End ---------- */

    /* ---------- Decoration Preferences Listener Start ---------- */
        decorationCheckboxes.forEach(checkbox => {
            checkbox.addEventListener("change", () => {
                const otherSelected = decorationCheckboxes.some(
                    decoration =>
                        decoration.value === "Other" && decoration.checked
                );
                otherDecorationField.hidden = !otherSelected;
                if (!otherSelected) {
                    otherDecorationInput.value = "";
                }
            });
        });
    /* ---------- Decoration Preferences Listener End ---------- */
/* ---------- CAKE DETAILS EVENT END ---------- */

/* ---------- PRINTING EVENTS START ---------- */
    printInquiry.addEventListener("click", () => {
        window.print();
    });
/* ---------- PRINTING EVENTS END ---------- */

/* ---------- FORM SUBMISSION EVENTS START ---------- */
    if (inquiryForm) {
        inquiryForm.addEventListener("submit", function (event) {
            event.preventDefault();

            // Hide all inquiry steps
            steps.forEach(step => {
                step.hidden = true;
            });

            // Display submission confirmation
            submissionMessage.hidden = false;
        });
    }
/* ---------- FORM SUBMISSION EVENTS END ---------- */

/* ---------- CAKE FUNCTIONS START ---------- */        
    /* ---------- Update Cake Tiers Start ---------- */
        function updateCakeTiers() {
            const selectedSize = cakeSize.value;
            const tierOptions = Array.from(cakeTiers.options);
            //Reset tier options while keeping the placeholder disabled
                tierOptions.forEach(option => {
                    if (option.value === "") {
                        option.disabled = true;
                        option.hidden = false;
                        return;
                    }
                    option.hidden = false;
                    option.disabled = false;
                });
            //Bento cakes only allow single tier
                if (selectedSize === "5-inch Bento") {
                    cakeTiers.value = "Single Tier";
                    tierOptions.forEach(option => {
                        if (option.value !== "Single Tier") {
                            option.hidden = true;
                            option.disabled = true;
                        }
                    });
                }
            // 2-Tier cake size defaults to two tiers
                else if (selectedSize === "2-Tier") {
                    cakeTiers.value = "Two Tiers";
                    tierOptions.forEach(option => {
                    if (option.value !== "Two Tiers" && option.value !== "") {
                        option.hidden = true;
                        option.disabled = true;
                    }
                });
            }
        }
    /* ---------- Update Cake Tiers End ---------- */


    /* ---------- Update Estimated Price Start ---------- */
        function updateEstimatedPrice() {
            const cakePrices = {
                "5-inch Bento": 650,
                "6-inch Round": 850,
                "8-inch Round": 1400,
                "2-Tier": 2800
            };

            const selectedSize = cakeSize.value;
            const price = cakePrices[selectedSize];

            if (!price) {
                estimatedPrice.textContent =
                    "Select a cake size to see the estimated price.";

                priceBreakdown.hidden = true;
                return;
            }
            const formattedPrice = `₱${price.toLocaleString("en-PH")}`;
            estimatedPrice.textContent = `Starting at ${formattedPrice}`;
            baseCakePrice.textContent = formattedPrice;
            totalCakePrice.textContent = formattedPrice;
            priceBreakdown.hidden = false;
        }
    /* ---------- Update Estimated Price End ---------- */


    /* ---------- Update Custom Shape Field Start ---------- */
        function updateCustomShapeField() {
            const isCustomShape = cakeShape.value === "Other";
            customShapeField.hidden = !isCustomShape;
            customCakeShape.required = isCustomShape;
            // Clear the description if the customer selects a standard shape
                if (!isCustomShape) {
                    customCakeShape.value = "";
                }
        }
    /* ---------- Update Custom Shape Field End ---------- */


    /* ---------- Update Frosting Color Field Start ---------- */
        function updateFrostingColorField() {
            const hasFrostingPreference = frostingType.value !== "No Preference"
                && frostingType.value !== "";
            frostingColorField.hidden = !hasFrostingPreference;
        }
    /* ---------- Update Frosting Color Field End ---------- */


    /* ---------- InscriptionShape field Start ---------- */
        function updateInscriptionShape() {
            const shape = cakeShape.value;
            inscriptionPreview.classList.remove(
                "shape-round",
                "shape-square",
                "shape-heart",
                "shape-custom"
            );
            switch (shape) {
                case "Round":
                    inscriptionPreview.classList.add("shape-round");
                    break;
                case "Square":
                    inscriptionPreview.classList.add("shape-square");
                    break;
                case "Heart":
                    inscriptionPreview.classList.add("shape-heart");
                    break;
                case "Other":
                    inscriptionPreview.classList.add("shape-custom");
                    break;
            }
        }
    /* ---------- InscriptionShape field End ---------- */
/* ---------- CAKE FUNCTIONS END ---------- */
    
/* ---------- INQUIRY REVIEW FUNCTIONS START ---------- */
    /* ---------- Display Inspiration Review Start ---------- */
    function displayInspirationReview() {

        const reviewContainer = $("#reviewInspiration");
        reviewContainer.innerHTML = "";

        const photoNames = selectedInspirationPhotos
            .map(file => file.name)
            .join(", ");

        const paragraph = document.createElement("p");
        paragraph.innerHTML = `<strong>Uploaded Photos:</strong> ${
            photoNames || "No photos uploaded"
        }`;

        reviewContainer.appendChild(paragraph);

        const imageContainer = document.createElement("div");
        imageContainer.classList.add("review-image-container");

        $$("#imagePreview img").forEach(image => {
            const preview = image.cloneNode(true);
            preview.classList.add("review-image");
            imageContainer.appendChild(preview);
        });

        reviewContainer.appendChild(imageContainer);
    }
    /* ---------- Display Inspiration Review End ---------- */

    /* ---------- Populate Inquiry Review Start ---------- */
        function populateReview() {
            // Helper to display information
                function displayReview(containerId, fields) {
                    const container = $("#" + containerId);
                    container.innerHTML = "";
                    fields.forEach(([label, value]) => {
                        const paragraph = document.createElement("p");
                        const strong = document.createElement("strong");
                        strong.textContent = label + ": ";
                        paragraph.appendChild(strong);
                        paragraph.appendChild(
                            document.createTextNode(value || "Not provided")
                        );
                        container.appendChild(paragraph);
                    });
                }
            // Contact Information
                displayReview("reviewContact", [
                    ["Full Name", $("#customerName").value],
                    ["Email", $("#customerEmail").value],
                    ["Phone", $("#customerPhone").value],
                    ["Preferred Contact Method", $("#preferredContact").value]
                ]);
            // Event Details
                displayReview("reviewEvent", [
                    ["Event Type", $("#eventType").value],
                    ["Event Date", $("#eventDate").value],
                    ["Location", $("#eventLocation").value],
                    ["Expected Guests", $("#guestCount").value],
                    ["Fulfillment Method", fulfillmentMethod.value],
                    ["Delivery Address",
                        fulfillmentMethod.value === "Delivery"
                            ? deliveryAddress.value.trim()
                            : "Store Pickup"
                    ],
                    ["Additional Details", $("#eventNotes").value]
                ]);
            // Cake Specifications
                displayReview("reviewCake", [
                    ["Preferred Budget", $("#cakeBudget").value],
                    ["Cake Size", $("#cakeSize").value],
                    ["Flavor", $("#cakeFlavor").value],
                    ["Number of Tiers", $("#cakeTiers").value],
                    ["Shape", $("#cakeShape").value],
                    ["Custom Shape", $("#customCakeShape").value],
                    ["Frosting", $("#frostingType").value],
                    ["Frosting Color", $("#frostingColor").value],
                    ["Preferred Decorations",
                        $$('input[name="cakeDecorations"]:checked')
                            .map(decoration => {
                                if (decoration.value === "Other") {
                                    return `Other: ${otherDecorationInput.value.trim() || "Not specified"}`;
                                }
                                return decoration.value;
                            })
                            .join(", ")
                    ],
                    ["Inscription", $("#cakeInscription").value],
                    ["Additional Specifications", $("#cakeDescription").value],
                    ["Estimated Starting Price", estimatedPrice.textContent]
                ]);
            // Cake Inspiration
                displayInspirationReview();
        }
    /* ---------- Populate Inquiry Review End ---------- */
/* ---------- INQUIRY REVIEW FUNCTIONS END ---------- */

/* ---------- INSPIRATION PHOTO EVENTS START ---------- */
    /* ---------- Inspiration Photo Upload Event Start ---------- */
        inspirationPhotos.addEventListener("change", () => {
            const newFiles = Array.from(inspirationPhotos.files);
            const messages = [];
            let addedCount = 0;
            clearPhotoMessage();
            newFiles.forEach(file => {
                if (!file.type.startsWith("image/")) {
                    messages.push(`${file.name}: Only image files are allowed.`);
                    return;
                }
                if (file.size > MAX_FILE_SIZE) {
                    messages.push(`${file.name}: Exceeds the 5 MB file size limit.`);
                    return;
                }
                const isDuplicate = selectedInspirationPhotos.some(
                    existingFile =>
                        existingFile.name === file.name &&
                        existingFile.size === file.size &&
                        existingFile.lastModified === file.lastModified
                );
                if (isDuplicate) {
                    messages.push(`${file.name}: Already selected.`);
                    return;
                }
                if (selectedInspirationPhotos.length >= MAX_PHOTOS) {
                    messages.push(`You can only upload up to ${MAX_PHOTOS} photos.`);
                    return;
                }
                selectedInspirationPhotos.push(file);
                addedCount++;
            });
            renderInspirationPreviews();
            updatePhotoCount();
            if (messages.length > 0) {
                showPhotoMessage(messages.join(" "), "error");
            } else if (addedCount > 0) {
                showPhotoMessage(
                    `${addedCount} photo${addedCount === 1 ? "" : "s"} added successfully.`,
                    "success"
                );
            }
            inspirationPhotos.value = "";
        });
    /* ---------- Inspiration Photo Upload Event End ---------- */
/* ---------- INSPIRATION PHOTO EVENTS END ---------- */


/* ---------- INSPIRATION PHOTO FUNCTIONS START ---------- */
    /* ---------- Render Inspiration Previews Start ---------- */
        function renderInspirationPreviews() {
            imagePreview.innerHTML = "";
            selectedInspirationPhotos.forEach((file, index) => {
                const reader = new FileReader();
                reader.onload = function (event) {

                    const previewContainer = document.createElement("div");
                    previewContainer.classList.add("preview-item");

                    const img = document.createElement("img");
                    img.src = event.target.result;
                    img.alt = "Cake inspiration photo";

                    const removeButton = document.createElement("button");
                    removeButton.type = "button";
                    removeButton.textContent = "Remove";
                    removeButton.classList.add("remove-photo");

                    removeButton.addEventListener("click", function () {
                        removeInspirationPhoto(index);
                    });

                    previewContainer.append(img, removeButton);
                    imagePreview.appendChild(previewContainer);
                };

                reader.readAsDataURL(file);
            });
        }
    /* ---------- Render Inspiration Previews End ---------- */

    /* ---------- Remove Inspiration Photo Start ---------- */
        function removeInspirationPhoto(index) {
            selectedInspirationPhotos.splice(index, 1);
            renderInspirationPreviews();
            updatePhotoCount();

            showPhotoMessage("1 photo removed successfully.", "success");
        }
    /* ---------- Remove Inspiration Photo End ---------- */

    /* ---------- Update Photo Count Start ---------- */
        function updatePhotoCount() {
            const count = selectedInspirationPhotos.length;
            photoCount.textContent =
                `${count} / ${MAX_PHOTOS} photos selected`;
        }
    /* ---------- Update Photo Count End ---------- */

    /* ---------- Show Photo Message Start ---------- */
        function showPhotoMessage(message, type = "error") {
            photoUploadMessage.textContent = message;
            photoUploadMessage.className = `photo-message ${type}`;
        }
    /* ---------- Show Photo Message End ---------- */
    
    /* ---------- Clear Photo Message Start ---------- */
        function clearPhotoMessage() {
            photoUploadMessage.textContent = "";
            photoUploadMessage.className = "";
        }
    /* ---------- Clear Photo Message End ---------- */
/* ---------- INSPIRATION PHOTO FUNCTIONS END ---------- */

/* ---------- FORM STEP NAVIGATION START ---------- */
    /* ---------- LISTENERS START ---------- */      
        /* ---------- Navigation Button Events Start---------- */
            //Next Buttons
            $("#iNext").addEventListener("click", nextStep);
            $("#iNext2").addEventListener("click", nextStep);
            $("#iNext3").addEventListener("click", nextStep);
            $("#iNext4").addEventListener("click", nextStep);
            //Back Buttons
            $("#iBack2").addEventListener("click", previousStep);
            $("#iBack3").addEventListener("click", previousStep);
            $("#iBack4").addEventListener("click", previousStep);
            $("#iBack5").addEventListener("click", previousStep);
        /* ---------- Navigation Button Events End ---------- */

        /* ---------- Review Section Edit Button Events Start---------- */
            $$(".review-edit").forEach(button => {
                button.addEventListener("click", function () {
                    const stepIndex = Number(this.dataset.step);
                    showStep(stepIndex);
                });
            });
        /* ---------- Review Section Edit Button Events End---------- */
    /* ---------- LISTENERS END ---------- */     

    /* ---------- Update Page Hero Text (Forms) Start---------- */
        function updateHero(stepIndex) {

            const heroEyebrow = $("#heroEyebrow");
            const heroTitle = $("#heroTitle");
            const heroDescription = $("#heroDescription");

            if (stepIndex === 4) {
                heroEyebrow.textContent = "ALMOST THERE";
                heroTitle.textContent = "Review Your Dream Cake";
                heroDescription.textContent =
                    "Take a final look at your cake details and inspiration photos. Make sure everything is correct before sending your inquiry.";
            } else {
                heroEyebrow.textContent = "LET'S GET STARTED";
                heroTitle.textContent = "Tell Us About Your Dream Cake";
                heroDescription.textContent =
                    "Fill out the details below so we can help create something special for you.";
            }
        }    
    /* ---------- Update Page Hero Text (Forms) End---------- */


    /* ---------- Display Selected Step Start---------- */
        function showStep(stepIndex) {
            currentStep = stepIndex;
            steps.forEach((step, index) => {
                step.hidden = index !== stepIndex;
            });
            progressIndicators.forEach((indicator, index) => {
                indicator.classList.toggle(
                    "active",
                    index <= stepIndex
                );
            });
            //Cosmetic update for Hero text based on the current step
            updateHero(stepIndex);
        }  
    /* ---------- Display Selected Step End---------- */    

    /* ---------- Validate Required Fields in the Current Step Start---------- */
        function validateStep() {

            const currentFormStep = steps[currentStep];

            const requiredFields = $$(
                "input[required], select[required], textarea[required]",
                currentFormStep
            );

            for (const field of requiredFields) {
                // Special validation for inspiration photos
                    if (field.id === "inspirationPhotos") {

                        if (selectedInspirationPhotos.length === 0) {
                            field.setCustomValidity(
                                "Please upload at least one inspiration photo."
                            );
                            field.reportValidity();
                            return false;
                        }

                        field.setCustomValidity("");
                        continue;
                    }

                    if (!field.checkValidity()) {
                        field.reportValidity();
                        return false;
                    }
            }
            return true;    
        }
    /* ---------- Validate Required Fields in the Current Step End---------- */

    /* ---------- Move to the Next Step Start---------- */
        function nextStep() {
            if (!validateStep()) return;
            if (currentStep < steps.length - 1) {
                // Populate the review page before displaying it
                    if (currentStep === 3) {
                        populateReview();
                    }
                    showStep(currentStep + 1);
            }
        }
    /* ---------- Move to the Next Step End---------- */

    /* ---------- Move to the Previous Step Start---------- */
        function previousStep() {
            if (currentStep > 0) {
                showStep(currentStep - 1);
            }
        }
    /* ---------- Move to the Previous Step End---------- */
/* ---------- FORM STEP NAVIGATION END ---------- */    


/* ---------- FORM INITIALIZATION START ---------- */
    /* ---------- Event Date Validation Start ---------- */
        // Get today's date using local time
        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        // Prevent selecting past dates
        eventDate.min = localDate;
    /* ---------- Event Date Validation End ---------- */


    /* ---------- Initialize Inquiry Form Start ---------- */
        if (inquiryForm) {
            submissionMessage.hidden = true;
            showStep(0);
        }
    /* ---------- Initialize Inquiry Form End ---------- */


    /* ---------- Initialize Cake Preview Start ---------- */
        updateInscriptionShape();
    /* ---------- Initialize Cake Preview End ---------- */
/* ---------- FORM INITIALIZATION END ---------- */