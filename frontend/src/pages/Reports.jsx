import API from "../api/axios";

const Reports = () => {

  const downloadExcel = async () => {

    const response = await API.get(
      "/reports/excel",
      {
        responseType: "blob",
      }
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link = document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "forecast_report.xlsx"
    );

    document.body.appendChild(link);

    link.click();
  };

  const downloadPDF = async () => {

    const response = await API.get(
      "/reports/pdf",
      {
        responseType: "blob",
      }
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link = document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "forecast_report.pdf"
    );

    document.body.appendChild(link);

    link.click();
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">
        Reports
      </h1>

      <div className="space-x-4">

        <button
          onClick={downloadExcel}
          className="bg-green-600 text-white px-5 py-3 rounded"
        >
          Download Excel
        </button>

        <button
          onClick={downloadPDF}
          className="bg-red-600 text-white px-5 py-3 rounded"
        >
          Download PDF
        </button>

      </div>

    </div>
  );
};

export default Reports;