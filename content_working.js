chrome.runtime.sendMessage(
  {
    type: "TEST_AI"
  },
  (response) => {

    console.log(
      JSON.stringify(response, null, 2)
    );

  }
);