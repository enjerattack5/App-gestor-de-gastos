import api from "../api/connectioAxios";

class DatosBD {
  getUserId() {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    return usuario?._id;
  }

  async getDatos() {
    return await api.get('/persona/buscar', {
      headers: { 'X-User-Id': this.getUserId() }
    });
  }

  async postDatos(data) {
    return await api.post('/persona/create', data, {
      headers: { 'X-User-Id': this.getUserId() }
    });
  }

  async deletePersona(id) {
    return await api.delete(`/persona/eliminar/${id}`, {
      headers: { 'X-User-Id': this.getUserId() }
    });
  }

  async updatePersona(id, data) {
    return await api.put(`/persona/modificar/${id}`, data, {
      headers: { 'X-User-Id': this.getUserId() }
    });
  }
}

export default new DatosBD();