export default {
  title: "Components/Button",
};

export const Primary = () => `
  <my-button variant="primary">
    Click Me
  </my-button>
`;

export const Secondary = () => `
  <my-button variant="secondary">
    Cancel
  </my-button>
`;

export const Disabled = () => `
  <my-button disabled>
    Disabled
  </my-button>
`;
