def test_criar_calculo(client):
    response = client.post(
        "/calculations/",
        json={
            "numero1": 10,
            "numero2": 5,
            "operacao": "soma"
        }
    )

    assert response.status_code == 201
    assert response.json()["resultado"] == 15
    assert response.json()["operacao"] == "soma"

def test_listar_calculos(client):
    client.post(
        "/calculations/",
        json={
            "numero1": 10,
            "numero2": 5,
            "operacao": "soma"
        }    
    )

    response = client.get("/calculations")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["resultado"] == 15

def test_divisao_por_zero_api(client):
    response = client.post(
        "/calculations",
        json={
            "numero1": 10,
            "numero2": 0,
            "operacao": "divisao"
        }
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Não é possível dividir por zero."
    