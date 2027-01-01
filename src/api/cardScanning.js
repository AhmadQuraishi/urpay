// @flow
import Env from '../../env';

class CardScanning {
  constructor(validateResponse, callAPI, CONSTANTS) {
    this.validateResponse = validateResponse;
    this.callAPI = callAPI;
    this.CONSTANTS = CONSTANTS;
  }

  /**
   * Scan card using Google Vision API
   * @param {string} base64Image - Base64 encoded image of the card
   * @returns {Promise} - Returns card details (cardNumber, cardHolderName, expireDate)
   */
  scanCardWithGoogleVision = (base64Image) => {
    const body = {
      requests: [
        {
          image: {
            content: base64Image,
          },
          features: [
            {
              type: 'TEXT_DETECTION',
            },
          ],
        },
      ],
    };

    return this.callAPI(
      'post',
      {
        url: `images:annotate?key=${Env.SCANCARD}`,
        type: 'GOOGLE_VISION',
      },
      body,
      {},
      {},
      {timeout: 30000}
    ).then((response) => {
      return this.validateResponse(response, () => {
        return response;
      });
    });
  };

  /**
   * Parse Google Vision API response to extract card details
   * @param {object} visionResponse - Response from Google Vision API
   * @returns {object} - Parsed card details
   */
  parseCardDetails = (visionResponse) => {
    try {
      const description = visionResponse?.responses?.[0]?.textAnnotations?.[0]?.description;
      
      if (!description) {
        return {
          cardNumber: undefined,
          cardHolderName: undefined,
          expireDate: undefined,
        };
      }

      const data = description.split('\n');
      const regex = /^[0-9\s]*$/;
      const nameRegex = /^[A-Z ]*$/;
      
      let finalCardNumber, finalCardHolderName, expireDate;

      data.forEach((element) => {
        if (element.length >= 16 && regex.test(element)) {
          finalCardNumber = element.replace(/\s+/g, '').trim();
        } else if (
          nameRegex.test(element) &&
          element.split(' ').length >= 2
        ) {
          finalCardHolderName = element;
        } else if (
          element.split('/').length === 2 &&
          regex.test(element.split('/')[0]) &&
          regex.test(element.split('/')[1])
        ) {
          expireDate = element;
        }
      });

      return {
        cardNumber: finalCardNumber,
        cardHolderName: finalCardHolderName,
        expireDate: expireDate,
      };
    } catch (e) {
      console.error('Error parsing card details:', e);
      return {
        cardNumber: undefined,
        cardHolderName: undefined,
        expireDate: undefined,
      };
    }
  };
}

export default CardScanning;

