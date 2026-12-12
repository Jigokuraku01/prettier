const panel = styled.div`
  transform: ${() => "translateX"}(calc(100% - var(--sidebar-width) - var(--sidebar-gap)));

  &:hover {
    transform: scale(1.05) ${() => "translateX"}(calc(100% - var(--sidebar-width) - var(--sidebar-gap)));
  }
`;
