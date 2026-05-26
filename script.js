// BOTÕES DE DIAS
const dayButtons = document.querySelectorAll(".day-btn");

// CONTAINER DOS TREINOS
const workoutsContainer = document.getElementById("workouts-container");

// EVENTO DOS BOTÕES
dayButtons.forEach((button) => {

  button.addEventListener("click", () => {

    // QUANTIDADE DE DIAS
    const numberOfDays = button.dataset.days;

    // LIMPA TREINOS ANTIGOS
    workoutsContainer.innerHTML = "";

    // CRIA OS TREINOS
    for (let i = 1; i <= numberOfDays; i++) {

      createWorkout();

    }

  });

});

// FUNÇÃO PARA CRIAR TREINO
function createWorkout() {

  // CARD PRINCIPAL
  const workoutCard = document.createElement("div");

  workoutCard.classList.add("workout-card");

  // INPUT DO DIA
  const dayInput =
    document.createElement("input");

  dayInput.type = "text";

  dayInput.placeholder =
    "Ex: Segunda-feira";

  dayInput.classList.add("day-input");

  // INPUT DOS MÚSCULOS
  const muscleInput =
    document.createElement("input");

  muscleInput.type = "text";

  muscleInput.placeholder =
    "Ex: Peito e Tríceps";

  muscleInput.classList.add("workout-input");

  // LISTA DE EXERCÍCIOS
  const exerciseList =
    document.createElement("div");

  exerciseList.classList.add("exercise-list");

  // BOTÃO ADICIONAR EXERCÍCIO
  const addExerciseButton =
    document.createElement("button");

  addExerciseButton.textContent =
    "+ Adicionar Exercício";

  addExerciseButton.classList.add(
    "add-exercise-btn"
  );

  // EVENTO DO BOTÃO
  addExerciseButton.addEventListener(
    "click",
    () => {

      createExercise(exerciseList);

    }
  );

  // ADICIONA ELEMENTOS NO CARD
  workoutCard.appendChild(dayInput);

  workoutCard.appendChild(muscleInput);

  workoutCard.appendChild(exerciseList);

  workoutCard.appendChild(addExerciseButton);

  // ADICIONA CARD NA TELA
  workoutsContainer.appendChild(workoutCard);

}

// FUNÇÃO PARA CRIAR EXERCÍCIO
function createExercise(container) {

  // LINHA DO EXERCÍCIO
  const exerciseItem =
    document.createElement("div");

  exerciseItem.classList.add("exercise-item");

  // INPUT NOME
  const exerciseName =
    document.createElement("input");

  exerciseName.type = "text";

  exerciseName.placeholder =
    "Nome do exercício";

  // INPUT SÉRIES
  const series =
    document.createElement("input");

  series.type = "number";

  series.placeholder = "Séries";

  // INPUT REPS
  const reps =
    document.createElement("input");

  reps.type = "number";

  reps.placeholder = "Reps";

  // INPUT PESO
  const weight =
    document.createElement("input");

  weight.type = "text";

  weight.placeholder = "Peso";

  // ADICIONA INPUTS
  exerciseItem.appendChild(exerciseName);

  exerciseItem.appendChild(series);

  exerciseItem.appendChild(reps);

  exerciseItem.appendChild(weight);

  // ADICIONA EXERCÍCIO NA LISTA
  container.appendChild(exerciseItem);

}
// BOTÃO PDF
const savePdfButton =
  document.getElementById("save-pdf-btn");

// EVENTO PDF
savePdfButton.addEventListener(
  "click",
  () => {

    // PEGA TODOS OS TREINOS
    const workoutCards =
      document.querySelectorAll(
        ".workout-card"
      );

    // HTML DO PDF
    let pdfContent = `
      <div class="pdf-container">

        <h1>
          TRAINING LIKE ZYZZ
        </h1>
    `;

    // PERCORRE TREINOS
    workoutCards.forEach((card) => {

      // DIA
      const day =
        card.querySelector(".day-input")
        .value || "Dia";

      // MÚSCULOS
      const muscles =
        card.querySelector(".workout-input")
        .value || "Treino";

      // COMEÇA BLOCO
      pdfContent += `
        <div class="pdf-workout">

          <h2>
            ${day.toUpperCase()}
            —
            ${muscles.toUpperCase()}
          </h2>

          <table>

            <thead>
              <tr>
                <th>Exercício</th>
                <th>Séries</th>
                <th>Reps</th>
                <th>Peso</th>
              </tr>
            </thead>

            <tbody>
      `;

      // EXERCÍCIOS
      const exercises =
        card.querySelectorAll(
          ".exercise-item"
        );

      exercises.forEach((exercise) => {

        const inputs =
          exercise.querySelectorAll("input");

        const name =
          inputs[0].value || "-";

        const series =
          inputs[1].value || "-";

        const reps =
          inputs[2].value || "-";

        const weight =
          inputs[3].value || "-";

        pdfContent += `
          <tr>
            <td>${name}</td>
            <td>${series}</td>
            <td>${reps}</td>
            <td>${weight}</td>
          </tr>
        `;

      });

      // FECHA TABELA
      pdfContent += `
            </tbody>

          </table>

        </div>
      `;

    });

    // FECHA CONTAINER
    pdfContent += `
      </div>
    `;

    // CRIA ELEMENTO TEMPORÁRIO
    const pdfElement =
      document.createElement("div");

    pdfElement.innerHTML =
      pdfContent;

    // ADICIONA NO BODY
    document.body.appendChild(
      pdfElement
    );

    // CONFIGURAÇÕES PDF
    const options = {

      margin: 0.5,

      filename:
        "training-like-zyzz.pdf",

      image: {
        type: "jpeg",
        quality: 1
      },

      html2canvas: {
        scale: 2
      },

      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait"
      }

    };

    // GERA PDF
    html2pdf()
      .set(options)
      .from(pdfElement)
      .save()
      .then(() => {

        // REMOVE ELEMENTO
        pdfElement.remove();

      });

  }
);

    // ÁREA QUE VAI VIRAR PDF
    const element =
  document.getElementById("workouts-container");

    // CONFIGURAÇÕES PDF
    const options = {
      margin: 0.5,
      filename: "training-like-zyzz.pdf",
      image: {
        type: "jpeg",
        quality: 1
      },
      html2canvas: {
        scale: 2
      },
      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait"
      }
    };

    // GERAR PDF
    html2pdf()
      .set(options)
      .from(element)
      .save();