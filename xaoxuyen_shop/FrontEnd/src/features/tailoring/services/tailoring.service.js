import api from '../../../utils/api';

export const tailoringService = {
  async createTailoringRequest(tailoringData) {
    return api.post('/tailoring', tailoringData);
  }
};
