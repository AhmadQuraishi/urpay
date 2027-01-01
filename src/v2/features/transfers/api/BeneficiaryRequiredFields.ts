/**
 * DEPRECATED - No longer used
 * 
 * The logic has been moved to BeneficiaryRequiredFieldsService.getRawRequiredFields()
 * which calls getBeneficiaryFieldsFromFirestore() directly.
 * 
 * This file is kept for reference only.
 * 
 * Old flow (removed):
 * Service → API.getBeneficiaryFields() → Firestore → Response
 * 
 * New flow:
 * Service → Firestore → Response
 * 
 * Previous Firestore documentation kept below for reference:
 * 
 * Collection: beneficiaries_required_fields
 * Documents: Organized by specificity (common → delivery → MTO → country → currency)
 */
